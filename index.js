import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());

const BASE_URL = "https://gnews.io/api/v4";

app.get("/news", async (req, res) => {
  try {
    const endpoint = req.query.endpoint;
    if (!endpoint) {
      return res.status(400).json({ error: "Missing endpoint" });
    }

    const url = `${BASE_URL}${endpoint}&token=${process.env.GNEWS_API_KEY}`;
    const response = await axios.get(url);

    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ articles: [] });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
