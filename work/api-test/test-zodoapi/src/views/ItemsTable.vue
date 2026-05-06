<template>
  <div>
    <h2>Items</h2>
    <ul v-if="items.length">
      <li v-for="item in items" :key="item.item_id">
        {{ item.name }} - {{ item.sku }} - ${{ item.rate }} - Stock: {{ item.stock_on_hand }}
      </li>
    </ul>
    <div v-else>Loading items...</div>
  </div>
</template>

<script>
import zohoService from "../services/zoho.js";
import { ref, onMounted } from "vue";

export default {
  setup() {
    const items = ref([]);

    const fetchItems = async () => {
      try {
        const res = await zohoService.getItems();
        items.value = res.data.items;
      } catch (err) {
        console.error(err);
      }
    };

    onMounted(fetchItems);
    return { items };
  }
};
</script>