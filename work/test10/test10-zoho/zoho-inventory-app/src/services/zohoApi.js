const axios = require('axios');

const ZOHO_API_URL = 'https://inventory.zoho.com/api/v1/contacts';
const ZOHO_OAUTH_TOKEN = 'YOUR_OAUTH_TOKEN'; // Replace with your actual OAuth token

const getContacts = async () => {
    try {
        const response = await axios.get(ZOHO_API_URL, {
            headers: {
                'Authorization': `Zoho-oauthtoken ${ZOHO_OAUTH_TOKEN}`,
                'Content-Type': 'application/json'
            }
        });
        return response.data.contacts;
    } catch (error) {
        console.error('Error fetching contacts from Zoho Inventory API:', error);
        throw error;
    }
};

module.exports = { getContacts };