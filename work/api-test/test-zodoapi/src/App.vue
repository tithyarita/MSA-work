<template>
  <div>
    <h1>Zoho Test Data</h1>

    <div v-if="loading">Loading Zoho contacts...</div>
    <div v-if="error" style="color:red">{{ error }}</div>

    <h2>Items</h2>
    <ul v-if="items.length">
      <li v-for="item in items" :key="item.item_id">
        {{ item.name }} - {{ item.sku }} - ${{ item.rate }}
      </li>
    </ul>

    <h2>Sales Orders</h2>
    <ul v-if="salesOrders.length">
      <li v-for="order in salesOrders" :key="order.salesorder_id">
        {{ order.salesorder_number }} - {{ order.customer_name }} - ${{ order.total }}
      </li>
    </ul>

    <h2>Customers</h2>
    <ul v-if="customers.length">
      <li v-for="customer in customers" :key="customer.contact_id">
        {{ customer.contact_name }} - {{ customer.email }}
      </li>
    </ul>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";

export default {
  setup() {
    const items = ref([]);
    const salesOrders = ref([]);
    const customers = ref([]);
    const error = ref("");
    const loading = ref(false);

    // Fetch contacts from backend proxy
    const fetchContactsFromProxy = async () => {
      loading.value = true;
      try {
        const res = await fetch('http://localhost:3001/api/contacts');
        const data = await res.json();
        if (data.code !== 0) {
          throw new Error(data.message || "Failed to fetch contacts");
        }
        customers.value = data.contacts || [];
      } catch (err) {
        error.value = err.message;
      } finally {
        loading.value = false;
      }
    };

    onMounted(fetchContactsFromProxy);

    return { items, salesOrders, customers, error, loading };
  },
};
</script>