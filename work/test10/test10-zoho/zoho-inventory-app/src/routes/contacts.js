const express = require('express');
const router = express.Router();
const zohoApi = require('../services/zohoApi');

router.get('/', async (req, res) => {
    try {
        const contacts = await zohoApi.fetchContacts();
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching contacts', error: error.message });
    }
});

module.exports = router;