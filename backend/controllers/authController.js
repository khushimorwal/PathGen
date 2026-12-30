const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Checks that a value is text and is not empty
const isFilledText = (value) => {
  return typeof value === "string" && value.trim() !== "";
};

const signup = async (req, res) => {
  try {
    // req.body is undefined when the request has no JSON body
    const { name, email, password } = req.body || {};

    if (!isFilledText(name) || !isFilledText(email) || !isFilledText(password)) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }
    if (!email.includes("@")) {
      return res.status(400).json({ message: "Please enter a valid email" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const cleanEmail = email.trim();

    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Never save the real password, only its hash
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name: name.trim(),
      email: cleanEmail,
      password: hashedPassword,
    });

    res
      .status(201)
      .json({ message: "User created successfully", userId: newUser._id });
  } catch (err) {
    // 11000 is MongoDB's code for a duplicate value in a unique field.
    // It can happen if the same signup is sent twice at the same moment.
    if (err.code === 11000) {
      return res.status(400).json({ message: "User already exists" });
    }
    console.error("Signup error:", err.message);
    res.status(500).json({ message: "Could not create the account" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!isFilledText(email) || !isFilledText(password)) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.trim() });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // The token stores the user's id and stops working after 7 days
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ message: "Login Successful", token });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ message: "Could not log in" });
  }
};

const getProfile = async (req, res) => {
  try {
    // "-password" means: return everything except the password
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (err) {
    console.error("Profile error:", err.message);
    res.status(500).json({ message: "Could not load the profile" });
  }
};

module.exports = { signup, login, getProfile };
