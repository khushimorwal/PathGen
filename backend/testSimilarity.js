require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');
const cosineSimilarity = require('./utils/cosineSimilarity');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function testSimilarity() {
  try {
    // Do similar-meaning texts
    const text1 = 'Learn Node.js backend development';
    const text2 = 'Node.js tutorial for building servers';

    // Ek bilkul different text
    const text3 = 'Best recipe for chocolate cake';

    // Teeno ke embeddings banao
    const response1 = await ai.models.embedContent({ model: 'gemini-embedding-001', contents: text1 });
    const response2 = await ai.models.embedContent({ model: 'gemini-embedding-001', contents: text2 });
    const response3 = await ai.models.embedContent({ model: 'gemini-embedding-001', contents: text3 });

    const embedding1 = response1.embeddings[0].values;
    const embedding2 = response2.embeddings[0].values;
    const embedding3 = response3.embeddings[0].values;

    // Compare karo
    const similarPairScore = cosineSimilarity(embedding1, embedding2);
    const differentPairScore = cosineSimilarity(embedding1, embedding3);

    console.log('Similar texts score (expect close to 1):', similarPairScore);
    console.log('Different texts score (expect much lower):', differentPairScore);
  } catch (err) {
    console.log('ERROR:', err.message);
  }
}

testSimilarity();