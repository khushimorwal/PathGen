const jwt = require("jsonwebtoken");

// Allows the request to continue only if it has a valid login token
const protect = (req, res, next) => {
  try {
    // The header looks like this: "Bearer <token>"
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token, access denied" });
    }
    const token = authHeader.split(" ")[1];

    // verify() throws an error if the token is fake or expired
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Save the user's id so the controllers know who is logged in
    req.userId = decoded.userId;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};
module.exports = protect;
