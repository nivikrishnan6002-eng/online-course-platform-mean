
const dns = require("node:dns");

// Fix MongoDB Atlas DNS SRV resolution
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const mongoose = require("mongoose");
const Course = require("./models/Course");

const app = express();

app.use(express.json());

// MongoDB connection
let connectionPromise;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured");
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 15000,
        connectTimeoutMS: 15000
      })
      .then(() => {
        console.log("MongoDB connected successfully!");
      })
      .catch((error) => {
        connectionPromise = null;
        console.error("MongoDB connection error:", error.message);
        throw error;
      });
  }

  await connectionPromise;
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "Online Course Platform API"
  });
});

// Check database connection
app.get("/api/db-status", async (req, res) => {
  try {
    await connectDB();

    res.json({
      status: "connected",
      database: mongoose.connection.name
    });
  } catch (error) {
    res.status(503).json({
      status: "disconnected",
      error: error.message
    });
  }
});

// Database middleware
app.use("/api", async (req, res, next) => {
  if (req.path === "/health" || req.path === "/db-status") {
    return next();
  }

  try {
    await connectDB();
    next();
  } catch (error) {
    res.status(503).json({
      message: "Database connection failed",
      error: error.message
    });
  }
});

// GET all courses
app.get("/api/courses", async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET course by ID
app.get("/api/courses/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.json(course);
  } catch (error) {
    res.status(400).json({
      message: "Invalid course ID"
    });
  }
});

// CREATE course
app.post("/api/courses", async (req, res) => {
  try {
    const course = await Course.create(req.body);

    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({
      message: error.message,
      errors: error.errors
    });
  }
});

// UPDATE course
app.put("/api/courses/:id", async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.json(course);
  } catch (error) {
    res.status(400).json({
      message: error.message,
      errors: error.errors
    });
  }
});

// DELETE course
app.delete("/api/courses/:id", async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.json({
      message: "Course deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid course ID"
    });
  }
});

module.exports = app;
