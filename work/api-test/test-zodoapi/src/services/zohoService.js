import axios from "axios";

const API_BASE = "http://localhost:3000/api";

export default {
  getItems() {
    return axios.get(`${API_BASE}/items`);
  },
  getSalesOrders() {
    return axios.get(`${API_BASE}/salesorders`);
  },
  createItem(item) {
    return axios.post(`${API_BASE}/items`, item);
  }
};
