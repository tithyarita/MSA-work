import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const {
  CLIENT_ID,
  CLIENT_SECRET,
  REFRESH_TOKEN,
  ORGANIZATION_ID
} = process.env;

// Function to get access token
async function getAccessToken() {
  const tokenRes = await axios.post(
    "https://accounts.zoho.com/oauth/v2/token",
    null,
    {
      params: {
        refresh_token: 1000.41a38fe188730f54bab4a89ac1958061.607f6055c3396f4c18d87ff6c4fcb467,
        client_id: 1000.W7B7EZE3YAX27FWP25A5GXDELCYMAJ,
        client_secret: 0063a9289428c00cd69474259b14ed680f3f06d04f,
        grant_type: "authorization_code",
      },
    }
  );

  return tokenRes.data.access_token;
}

// GET ITEMS
app.get("/api/items", async (req, res) => {
  try {
    const accessToken = await getAccessToken();

    const response = await axios.get(
      `https://inventory.zoho.com/api/v1/items?organization_id=${ORGANIZATION_ID}`,
      {
        headers: {
          Authorization: `Zoho-oauthtoken ${accessToken}`,
        },
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send(err.response?.data || err.message);
  }
});

// GET SALES ORDERS
app.get("/api/salesorders", async (req, res) => {
  try {
    const accessToken = await getAccessToken();
    const response = await axios.get(
      `https://inventory.zoho.com/api/v1/salesorders?organization_id=${ORGANIZATION_ID}&per_page=25&filter_by=Status.All`,
      {
        headers: {
          Authorization: `Zoho-oauthtoken ${accessToken}`,
        },
      }
    );
    res.json(response.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send(err.response?.data || err.message);
  }
});

// CREATE ITEM
app.post("/api/items", async (req, res) => {
  try {
    const { name, rate, description, sku, stock } = req.body;

    const accessToken = await getAccessToken();

    const response = await axios.post(
      `https://inventory.zoho.com/api/v1/items?organization_id=${ORGANIZATION_ID}`,
      {
        name,
        rate,
        description,
        sku,
        initial_stock: stock
      },
      {
        headers: {
          Authorization: `Zoho-oauthtoken ${accessToken}`,
        },
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send(err.response?.data || err.message);
  }
});

app.listen(3000, () =>
  console.log("Server running at http://localhost:3000")
);