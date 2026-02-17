const express = require("express");
const cors = require("cors");
const axios = require("axios");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend files from public folder
app.use(express.static(path.join(__dirname, "../public")));

// Root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Translate route (Using MyMemory API - stable & free)
app.post("/translate", async (req, res) => {
  try {
    const { text, target } = req.body;

    if (!text || !target) {
      return res.status(400).json({ error: "Missing text or target language" });
    }

    const response = await axios.get(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${target}`
    );

    res.json({
      translatedText: response.data.responseData.translatedText
    });

  } catch (error) {
    console.error("ERROR:", error.response?.data || error.message);
    res.status(500).json({ error: "Translation failed" });
  }
});

// Start server
app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
