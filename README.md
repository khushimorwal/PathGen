# PathGen

PathGen is a learning roadmap generator for IT skills. Write a goal like "I want to learn MERN Stack" and get the topics in the right order, trusted resources for every topic, and a weekly plan written by AI.

## Features

- Signup and login with JWT and hashed passwords
- Step-by-step roadmaps for MERN Stack, Data Science, Data Analysis, AWS, Agentic AI, C, C++ and single topics like MongoDB
- 134 learning resources, sorted from beginner to advanced
- Weekly plan written by Google Gemini, using only those resources
- Saved roadmaps, a resources page for every roadmap, and a profile page
- Dark and light theme

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React, React Router, Vite, CSS |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| AI | Google Gemini |

## How a roadmap is made

1. The backend finds the topics in the user's goal (`backend/utils/findTopics.js`).
2. It collects the resources of those topics in learning order from MongoDB.
3. It sends them to Gemini, which writes a weekly plan using only those resources.
4. The roadmap is saved in MongoDB and shown to the user.

This is retrieval-augmented generation (RAG): first find the right data, then let the AI write with it.

## Run it on your computer

You need Node.js 22, a MongoDB database and a Gemini API key.

Create the file `backend/.env`:

```
MONGO_URI=your MongoDB connection string
JWT_SECRET=a long random text
GEMINI_API_KEY=your Gemini API key
```

Start the backend (http://localhost:3000). `npm run seed` saves the learning resources in your database, so you need it only once:

```bash
cd backend
npm install
npm run seed
npm run dev
```

Start the frontend in a second terminal (http://localhost:5173):

```bash
cd frontend
npm install
npm run dev
```

If the backend has another address, set it in `frontend/.env.local` as `VITE_API_URL`.
