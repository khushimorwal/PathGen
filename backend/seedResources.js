// Run this with: npm run seed
// It saves the resources of data/resources.js in MongoDB.
// It is safe to run again: a resource with the same URL is updated, not added twice.
// It never deletes anything.
require("dotenv").config();
const mongoose = require("mongoose");
const Resource = require("./models/Resource");
const learningResources = require("./data/resources");

async function seedResources() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    let added = 0;
    let alreadySaved = 0;

    for (let i = 0; i < learningResources.length; i++) {
      const resource = learningResources[i];

      const result = await Resource.updateOne(
        // Find the resource by its URL
        { url: resource.url },
        {
          $set: {
            title: resource.title,
            type: resource.type,
            topic: resource.topic,
            subtopic: resource.subtopic,
            level: resource.level,
            // MongoDB does not remember the order of the file, so we save it
            order: i + 1,
          },
          // The description is saved only for a new resource, because the
          // embedding of an old resource was made from its old description
          $setOnInsert: { description: resource.description },
        },
        // upsert: add the resource if it was not found
        { upsert: true, runValidators: true },
      );

      if (result.upsertedCount === 1) {
        added++;
      } else {
        alreadySaved++;
      }
    }

    console.log(`New resources added: ${added}`);
    console.log(`Resources that were already saved: ${alreadySaved}`);
  } catch (err) {
    console.error("ERROR:", err.message);
    process.exitCode = 1;
  } finally {
    // Close the connection even after an error, otherwise the script never ends
    await mongoose.connection.close();
  }
}
seedResources();
