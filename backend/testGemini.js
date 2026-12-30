require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function testConnection() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: 'Say hello in one short sentence.'
    });
    console.log('SUCCESS! Gemini responded:');
    console.log(response.text);
  } catch (err) {
    console.log('ERROR:', err.message);
  }
}

testConnection();