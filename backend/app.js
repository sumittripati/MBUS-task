const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const notFound = require("./middleware/notfound");
const errorHandler = require("./middleware/errormiddleware");

const app = express();

// Parse JSON
app.use(express.json());

// CORS Configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/tickets", ticketRoutes);

// Test Route
app.get("/api", (req, res) => {
  res.status(200).json({ message: "API is running successfully 🚀" });
});

// 404 Not Found
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

module.exports = app;
