<template>
  <div>
    <h2>Sales Orders</h2>
    <ul v-if="orders.length">
      <li v-for="order in orders" :key="order.salesorder_id">
        {{ order.salesorder_number }} - {{ order.customer_name }} - ${{ order.total }}
      </li>
    </ul>
    <div v-else>Loading sales orders...</div>
  </div>
</template>

<script>
import zohoService from "../services/zoho.js";
import { ref, onMounted } from "vue";

export default {
  setup() {
    const orders = ref([]);

    const fetchOrders = async () => {
      try {
        const res = await zohoService.getSalesOrders();
        orders.value = res.data.salesorders;
      } catch (err) {
        console.error(err);
      }
    };

    onMounted(fetchOrders);
    return { orders };
  }
};
</script>