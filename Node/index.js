const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const Registeruser = require("./model");
const middleware = require("./middleware");
const multer = require("multer");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

const jwtSecret = process.env.JWT_SECRET || "your_fallback_secret";

mongoose
  .connect(
    "mongodb+srv://lingamanil7702:Anil%40123@cluster0.29fax.mongodb.net/authapp?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ Error connecting DB:", err));

app.post("/register", async (req, res) => {
  try {
    const { username, email, password, confirmpassword } = req.body;
    const exist = await Registeruser.findOne({ email });

    if (exist) {
      return res.status(400).send("User already registered");
    }
    if (password !== confirmpassword) {
      return res.status(400).send("Passwords do not match");
    }

    const newUser = new Registeruser({
      username,
      email,
      password,
      confirmpassword,
    });
    await newUser.save();

    return res.status(200).send("Registered successfully");
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).send("Internal Server Error");
  }
});

app.get("/getdata", async (req, res) => {
  try {
    const alldata = await Registeruser.find();
    res.send(alldata);
  } catch (error) {
    console.error("GetData error:", error);
    res.status(500).send("Internal Server Error");
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const existed = await Registeruser.findOne({ email });

    if (!existed) {
      return res.status(400).send("User not found");
    }

    if (existed.password !== password) {
      return res.status(400).send("Invalid credentials");
    }

    const payload = {
      user: {
        id: existed._id,
      },
    };

    jwt.sign(payload, jwtSecret, { expiresIn: "1h" }, (err, token) => {
      if (err) {
        console.error("JWT signing error:", err);
        return res.status(500).send("Token generation failed");
      }

      return res.json({ token });
    });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).send("Server error");
  }
});

app.get("/myprofile", middleware, async (req, res) => {
  try {
    let exist = await Registeruser.findById(req.user.id);

    if (!exist) {
      return res.status(400).json({ message: "User not found" });
    }

    res.json(exist);
  } catch (error) {
    console.error("MyProfile error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
