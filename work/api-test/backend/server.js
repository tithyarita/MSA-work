// server.js
import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());

const { CLIENT_ID, CLIENT_SECRET, REFRESH_TOKEN, ORGANIZATION_ID, PORT } = process.env;

let cachedToken = null;
let tokenExpiry = null;

async function getAccessToken() {
  if (cachedToken && tokenExpiry > Date.now()) return cachedToken;

  const res = await axios.post("https://accounts.zoho.com/oauth/v2/token", null, {
    params: {
      refresh_token: REFRESH_TOKEN,
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      grant_type: "refresh_token"
    }
  });

  cachedToken = res.data.access_token;
  tokenExpiry = Date.now() + res.data.expires_in * 1000 - 60000;
  return cachedToken;
}

// GET ITEMS
app.get("/items", async (req, res) => {
  const token = await getAccessToken();
  const response = await axios.get(
    `https://inventory.zoho.com/api/v1/items?organization_id=${ORGANIZATION_ID}`,
    { headers: { Authorization: `Zoho-oauthtoken ${token}` } }
  );
  res.json(response.data);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));