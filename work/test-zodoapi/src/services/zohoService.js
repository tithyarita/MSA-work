// src/services/zohoService.js
import axios from 'axios';

// Backend endpoint for fetching Zoho Inventory items
const API_URL = 'http://localhost:3000/api/items';

export const getItems = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data; // returns the list of items
  } catch (error) {
    console.error('Error fetching items:', error);
    return [];
  }
};