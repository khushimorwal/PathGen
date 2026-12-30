const express = require('express');
const router = express.Router();
const {addResources, getAllResources} = require('../controllers/resourceController');
const protect = require('../middleware/authMiddleware');
const { embeddingLimiter } = require('../middleware/rateLimiter');

// Adding a resource uses the Gemini API, so the user must be logged in
router.post('/' , protect, embeddingLimiter, addResources);
router.get('/' , getAllResources);

module.exports = router;
