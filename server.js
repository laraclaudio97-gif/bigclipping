
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Backend health check

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    app: "BigClipping",
    message: "Backend is running"
  });
});

// Video processing endpoint
app.post("/api/analyze", async (req, res) => {
  const { url } = req.body || {};

  if (!url) {
    return res.status(400).json({
      success: false,
      message: "Please provide a YouTube URL."
    });
  }

  try {
    const parsed = new URL(url);

    const allowedHosts = [
      "youtube.com",
      "www.youtube.com",
      "m.youtube.com",
      "youtu.be",
      "www.youtube-nocookie.com"
    ];

    if (!allowedHosts.includes(parsed.hostname)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid YouTube URL."
      });
    }

    return res.status(501).json({
      success: false,
      message: "Video processing is not connected yet."
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid video URL."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`BigClipping running on port ${PORT}`);
});
