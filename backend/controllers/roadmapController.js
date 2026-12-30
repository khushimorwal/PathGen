const { GoogleGenAI } = require("@google/genai");
const Resource = require("../models/Resource");
const cosineSimilarity = require("../utils/cosineSimilarity");
const getEmbedding = require("../utils/getEmbedding");
const Roadmap = require("../models/Roadmap");
const findTopics = require("../utils/findTopics");
const { learningPaths } = require("../data/learningPaths");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Checks that the query is text and is not empty
const isValidQuery = (query) => {
  return typeof query === "string" && query.trim() !== "";
};

// Used by the search API:
// finds the resources whose meaning is closest to the user's query
const findTopResources = async (query, limit) => {
  const queryEmbedding = await getEmbedding(query);

  // Skip resources that have no embedding, because they cannot be compared
  const allResources = await Resource.find({ "embedding.0": { $exists: true } });

  const scoredResources = allResources.map((resource) => {
    const score = cosineSimilarity(queryEmbedding, resource.embedding);
    return { resource, score };
  });

  // Highest score first
  scoredResources.sort((a, b) => b.score - a.score);

  return scoredResources.slice(0, limit);
};

// Used to sort resources from easy to difficult
const levelOrder = { beginner: 1, intermediate: 2, advanced: 3 };

// The "Retrieval" part of RAG:
// collects the resources of the chosen topics from MongoDB and puts them in learning order.
const buildSteps = async (topics) => {
  const steps = [];

  // Any logged-in user can add a resource with the API, and it has no order.
  // We skip those, so that nobody can change the roadmaps of other users.
  const learningResources = await Resource.find({
    topic: { $in: topics },
    order: { $exists: true },
  })
    .select("title description url type topic subtopic level -_id")
    .sort({ order: 1 })
    .lean(); // lean() gives plain objects, we only need to read them

  for (const topic of topics) {
    const topicResources = learningResources.filter((r) => r.topic === topic);

    for (const resource of topicResources) {
      // For one topic (MongoDB) every subtopic is a step: setup, CRUD, indexes...
      // For many topics (MERN) every topic is a step: HTML, CSS, JavaScript...
      const stepTitle = topics.length === 1 ? resource.subtopic : resource.topic;

      let step = steps.find((s) => s.title === stepTitle);
      if (!step) {
        step = { title: stepTitle, resources: [] };
        steps.push(step);
      }
      step.resources.push(resource);
    }
  }

  // Inside every step, show beginner resources first
  for (const step of steps) {
    step.resources.sort((a, b) => levelOrder[a.level] - levelOrder[b.level]);
  }

  return steps;
};

// Creates the instructions that we send to Gemini
const buildPrompt = (query, topics, steps) => {
  const stepList = steps
    .map((step, i) => {
      const resourceLines = step.resources
        .map((r) => `   - ${r.title} (${r.type}, ${r.level}): ${r.description}`)
        .join("\n");
      return `${i + 1}. ${step.title}\n${resourceLines}`;
    })
    .join("\n");

  return `You are a learning roadmap assistant. A student wrote: "${query}"

The student will learn: ${topics.join(", ")}

These are the steps in the correct learning order, with their resources:

${stepList}

Create a week-by-week learning plan for a beginner.

Follow these rules:
- Follow the steps in the same order. Do not skip a step.
- Do not add topics or resources that are not in the list.
- Begin directly with Week 1, without an introduction.
- Start every week with a heading exactly like this: ### Week 1: Short title
- For every week write a short goal, what to study and one small practice task.
- Write each resource title exactly as it appears in the list.
- Do not write URLs. The app shows the links separately.`;
};

// Sends an error response for the two routes that call Gemini
const sendAiError = (res, err, message) => {
  console.error(message, err.message);

  // Status 429 means the Gemini usage limit was reached
  if (err.status === 429) {
    return res.status(429).json({ message: "AI usage limit reached. Please try again later." });
  }
  res.status(500).json({ message });
};

const searchResources = async (req, res) => {
  try {
    const { query } = req.body || {};

    if (!isValidQuery(query)) {
      return res.status(400).json({ message: "Query is required" });
    }

    const scoredResources = await findTopResources(query, 5);

    const topResources = scoredResources.map((item) => ({
      _id: item.resource._id,
      title: item.resource.title,
      description: item.resource.description,
      url: item.resource.url,
      type: item.resource.type,
      topic: item.resource.topic,
      level: item.resource.level,
      isFree: item.resource.isFree,
      score: item.score,
    }));

    res.json(topResources);
  } catch (err) {
    sendAiError(res, err, "Could not search the resources.");
  }
};

const generateRoadmap = async (req, res) => {
  try {
    const { query } = req.body || {};
    if (!isValidQuery(query)) {
      return res.status(400).json({ message: "Query is required" });
    }

    // Step 1: understand what the user wants to learn
    const topics = findTopics(query);

    if (topics.length === 0) {
      const pathNames = learningPaths.map((path) => path.name).join(", ");
      return res.status(400).json({
        message: `We do not have resources for this topic yet. You can try: ${pathNames}, or a single topic like MongoDB, Python, C or C++.`,
      });
    }

    // Step 2: collect the resources of those topics in learning order
    const steps = await buildSteps(topics);

    // This happens only if the resources were never saved in MongoDB (npm run seed)
    if (steps.length === 0) {
      return res.status(500).json({ message: "Resources are not available right now." });
    }

    // Step 3: ask Gemini to write a weekly plan using those resources
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: buildPrompt(query, topics, steps),
    });

    if (!response.text) {
      return res.status(502).json({ message: "The AI returned an empty roadmap. Please try again." });
    }

    // Step 4: save the roadmap so the user can open it again later
    const allResources = steps.flatMap((step) => step.resources);

    const newRoadmap = await Roadmap.create({
      user: req.userId,
      query: query.trim(),
      roadmapText: response.text,
      steps: steps,
      resourcesUsed: allResources.map((r) => ({ title: r.title, url: r.url })),
    });

    // Step 5: send the saved roadmap to the frontend
    res.json({
      _id: newRoadmap._id,
      query: newRoadmap.query,
      roadmap: newRoadmap.roadmapText,
      steps: newRoadmap.steps,
      resourcesUsed: newRoadmap.resourcesUsed,
    });
  } catch (err) {
    sendAiError(res, err, "Could not generate the roadmap.");
  }
};

const getMyRoadmaps = async (req, res) => {
  try {
    // Only this user's roadmaps, newest first
    const roadmaps = await Roadmap.find({ user: req.userId }).sort({
      createdAt: -1,
    });
    res.json(roadmaps);
  } catch (err) {
    console.error("Get roadmaps error:", err.message);
    res.status(500).json({ message: "Could not load your roadmaps" });
  }
};

module.exports = { searchResources, generateRoadmap, getMyRoadmaps };
