import express from "express";
import healthRouter from "./routes/health.js";

const app = express();
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.status(200).send("Welcome to DETZ Guided Tasks API ✅");
});

// Health route
app.use("/api", healthRouter);

// Prevent favicon 404
app.get("/favicon.ico", (req, res) => res.status(204).end());

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(500).json({ error: "Internal Server Error" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

export default app;
