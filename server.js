import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const SUPABASE_URL = "https://gwnlainlhajbbirezhst.supabase.co/rest/v1/device_readings";
const SUPABASE_KEY = process.env.SUPABASE_KEY;

app.post("/ingest", async (req, res) => {
  try {
    const response = await fetch(SUPABASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Prefer": "return=minimal"
      },
      body: JSON.stringify(req.body)
    });

    const text = await response.text();
    res.status(response.status).send(text);

  } catch (err) {
    res.status(500).send("Proxy error");
  }
});

app.get("/", (req, res) => {
  res.send("Gas Proxy Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});