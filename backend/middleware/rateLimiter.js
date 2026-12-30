const { rateLimit } = require("express-rate-limit");

// Every Gemini request uses our API limit, so one user cannot send too many.
// Use these after "protect", because they need req.userId.
const createLimiter = (maxRequests) => {
  return rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    limit: maxRequests,
    // Count the requests of every user separately
    keyGenerator: (req) => req.userId,
    // Do not count requests that failed, for example an unknown topic
    skipFailedRequests: true,
    message: { message: "You have reached the hourly limit. Please try again later." },
  });
};

// 10 roadmaps per hour, and 30 per hour for the smaller requests
const roadmapLimiter = createLimiter(10);
const embeddingLimiter = createLimiter(30);

module.exports = { roadmapLimiter, embeddingLimiter };
