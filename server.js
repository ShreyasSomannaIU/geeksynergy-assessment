// server.js
import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("Backend running ✅"));

// ✅ Correct API route
app.get("/movies", async (req, res) => {
  try {
    const { data } = await axios.post("https://hoblist.com/api/movieList", {
      category: "movies",
      language: "kannada",
      genre: "all",
      sort: "voting",
    });
    console.log("✅ Hoblist API Response:", data);
    res.json(data); // send JSON back to frontend
  } catch (error) {
    console.error("❌ Server error fetching movies:", error.message);
    res.status(500).json({ message: "Failed to fetch movies" });
  }
});

app.listen(4000, () => console.log("✅ Server running on http://localhost:4000"));
