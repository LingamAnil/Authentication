const jwt = require("jsonwebtoken");
require("dotenv").config(); 

const jwtSecret = process.env.JWT_SECRET || "your_fallback_secret";

module.exports = function (req, res, next) {
  try {
    const token = req.header("x-token");
    if (!token) {
      return res.status(400).send("Token not found");
    }

    const decode = jwt.verify(token, jwtSecret);
    req.user = decode.user;
    next();
  } catch (error) {
    console.error("Middleware error:", error.message);
    return res.status(500).send("Server error");
  }
};
