<template>
  <div>
    <h1>Zoho Sales Orders</h1>
    <div v-if="error" style="color: red">{{ error }}</div>

    <ul v-if="salesOrders.length">
      <li v-for="order in salesOrders" :key="order.salesorder_id">
        {{ order.salesorder_number }} - {{ order.customer_name }} - ${{ order.total }}
      </li>
    </ul>

    <div v-else>
      Loading sales orders...
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";

export default {
  setup() {
    const salesOrders = ref([]);
    const error = ref("");

    const fetchSalesOrders = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/salesorders");
        const data = await res.json();
        if (data.salesorders) {
          salesOrders.value = data.salesorders;
        } else {
          throw new Error("Invalid data returned from backend");
        }
      } catch (err) {
        error.value = err.message;
      }
    };

    onMounted(fetchSalesOrders);

    return { salesOrders, error };
  },
};
</script>