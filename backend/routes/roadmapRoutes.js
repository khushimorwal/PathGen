const express = require('express');
const router = express.Router();
const { searchResources, generateRoadmap, getMyRoadmaps } = require('../controllers/roadmapController');
const protect = require('../middleware/authMiddleware');
const { roadmapLimiter, embeddingLimiter } = require('../middleware/rateLimiter');

// Searching uses the Gemini API, so the user must be logged in
router.post('/search', protect, embeddingLimiter, searchResources);
router.post('/generate', protect, roadmapLimiter, generateRoadmap);
router.get('/my-roadmaps' , protect, getMyRoadmaps);

module.exports = router;