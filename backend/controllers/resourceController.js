const Resource = require("../models/Resource");
const getEmbedding = require("../utils/getEmbedding");

const addResources = async (req, res) => {
  try {
    const { title, description, url, type, topic, level, isFree } = req.body || {};

    const resource = new Resource({
      title,
      description,
      url,
      type,
      topic,
      level,
      isFree,
    });

    // Check the data first, so we do not call Gemini for an invalid resource
    await resource.validate();

    // The embedding is needed to find this resource when making a roadmap
    resource.embedding = await getEmbedding(resource.description);
    await resource.save();

    res.status(201).json({ message: "Resource added successfully", resourceId: resource._id });
  } catch (err) {
    // Mongoose gives this error when a field is missing or has a wrong value
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    console.error("Add resource error:", err.message);
    res.status(500).json({ message: "Could not add the resource" });
  }
};

const getAllResources = async (req, res) => {
  try {
    // The embedding is a very long list of numbers that the frontend does not need
    const resources = await Resource.find().select("-embedding").sort({ createdAt: -1 });
    res.json(resources);
  } catch (err) {
    console.error("Get resources error:", err.message);
    res.status(500).json({ message: "Could not load the resources" });
  }
};

module.exports = { addResources, getAllResources };
