const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors()); // Allow all origins for dev

// Replace with your actual Zoho access token and org ID
const ZOHO_ACCESS_TOKEN = '1000.0773aafc19518a5b926ed668cb0a981e.8278d621497db07f0eac8feb648af1d3';
const ZOHO_ORG_ID = '915891682';

app.get('/api/contacts', async (req, res) => {
  try {
    const zohoUrl = `https://www.zohoapis.com/inventory/v1/contacts?organization_id=${ZOHO_ORG_ID}`;
    const zohoRes = await fetch(zohoUrl, {
      headers: { Authorization: `Zoho-oauthtoken ${ZOHO_ACCESS_TOKEN}` }
    });
    const data = await zohoRes.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
