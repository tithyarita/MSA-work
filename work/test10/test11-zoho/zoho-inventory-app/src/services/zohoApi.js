const axios = require('axios');

const ZOHO_API_URL = 'https://www.zohoapis.com/inventory/v1/contacts';
const ORGANIZATION_ID = '915895558';

// Use provided tokens
let accessToken = '1000.aa0ad6e0fc025aff737de1ef7f2372a7.cf0d9e28a9abd3bef344e7f2b9381309';
let refreshToken = '1000.6925efd61b240b2059aa8fd20e8badd6.d0f7234d80c78c49ed30536fe6133ee3';
let tokenExpiry = Date.now() + (3600 - 300) * 1000; // expires_in minus 5 min

// Optionally: implement refresh logic here in the future
async function getAccessToken() {
    // In production, check expiry and refresh if needed
    return accessToken;
}


const getContacts = async () => {
    try {
        const token = await getAccessToken();
        const response = await axios.get(ZOHO_API_URL, {
            headers: {
                'Authorization': `Zoho-oauthtoken ${token}`,
                'Content-Type': 'application/json',
                'Organization-Id': ORGANIZATION_ID
            }
        });
        return response.data.contacts;
    } catch (error) {
        console.error('Error fetching contacts from Zoho Inventory API:', error.response ? error.response.data : error);
        throw error;
    }
};

module.exports = { getContacts };