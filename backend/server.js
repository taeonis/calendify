import express from "express";
import fetch from "node-fetch";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
app.use(cors({
    origin: "http://127.0.0.1:5173"
}));
app.use(bodyParser.json());

app.post("/api/token", async (req, res) => {
  const { clientId, code, verifier, redirectUri } = req.body;

  const params = new URLSearchParams();
  params.append("client_id", clientId);
  params.append("grant_type", "authorization_code");
  params.append("code", code);
  params.append("redirect_uri", redirectUri);
  params.append("code_verifier", verifier);

  try {
    const response = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch token" });
  }
});

app.listen(3001, () => console.log("Backend running on http://127.0.0.1:3001"));
