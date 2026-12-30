require('dotenv').config();
const {GoogleGenAI} = require('@google/genai');

const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

async function testEmbedding() {
    try {
        const response = await ai.models.embedContent({
            model:'gemini-embedding-001',
            contents: 'A beginner-friendly video course covering Node.js fundamentals.'
        });
        console.log('SUCCESS! Embedding generated:');
        console.log(response.embeddings[0].values.slice(0,5));
        console.log('Total numbers in the embedding:' , response.embeddings[0].values.length);
    } catch (err) {
        console.log('ERROR:', err.message);
    }
}
testEmbedding();