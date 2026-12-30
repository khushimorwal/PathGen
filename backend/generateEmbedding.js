// Run this with: npm run embed
// It creates embeddings for resources that do not have one yet,
// for example resources that were added directly in MongoDB.
require("dotenv").config();
const mongoose = require("mongoose");
const Resource = require("./models/Resource");
const getEmbedding = require("./utils/getEmbedding");

async function generateMissingEmbeddings() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    const resources = await Resource.find({ "embedding.0": { $exists: false } });
    console.log(
      `Found ${resources.length} resources without an embedding.`,
    );

    for (const resource of resources) {
      resource.embedding = await getEmbedding(resource.description);
      await resource.save();

      console.log(`Done: ${resource.title}`);
    }
    console.log("All resources have embeddings!");
  } catch (err) {
    console.error("ERROR:", err.message);
    process.exitCode = 1;
  } finally {
    // Close the connection even after an error, otherwise the script never ends
    await mongoose.connection.close();
  }
}
generateMissingEmbeddings();
