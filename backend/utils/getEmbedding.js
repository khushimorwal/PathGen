const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Asks Gemini to turn a text into an embedding.
// An embedding is a list of numbers that represents the meaning of the text.
async function getEmbedding(text) {
    const response = await ai.models.embedContent({
        model: 'gemini-embedding-001',
        contents: text
    });

    return response.embeddings[0].values;
}

module.exports = getEmbedding;
