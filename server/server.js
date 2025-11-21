// server/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import { connectMongo } from "./services/mongoService.js";
import { addReview, getReviews } from "./controllers/reviewController.js";
import { analyzeReview } from "./controllers/awsController.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3001;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB Atlas (updated)
connectMongo(); // no need to pass URI, it reads from .env

// Serve client files
app.use(express.static(path.join(__dirname, "../client")));

// API routes
app.post("/api/reviews", addReview);
app.post("/api/analyze", analyzeReview);
app.get("/api/reviews", getReviews);

// Fallback
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

app.listen(PORT, () => console.log(`🚀 Running at http://localhost:${PORT}`));
