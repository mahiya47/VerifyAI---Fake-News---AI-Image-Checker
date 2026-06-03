require("dotenv").config();
const express = require("express");
const cors = require("cors");

const articleRoutes = require("./routes/article");
const imageRoutes = require("./routes/image");

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(
  cors({
    origin: "http://localhost:5173", // your React frontend URL
    methods: ["GET", "POST"],
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/", (req, res) => {
  res.json({ message: "VerifyAI Backend is running ✅" });
});

// Routes
app.use("/api/article", articleRoutes);
app.use("/api/image", imageRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);
  res.status(500).json({ error: "Something went wrong on the server." });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
