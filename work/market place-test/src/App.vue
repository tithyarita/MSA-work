<template>
  <div>
    <h1>Inventory Items</h1>
    <ul>
      <li v-for="item in items" :key="item.item_id">
        {{ item.name }} - Qty: {{ item.available_stock }}
      </li>
    </ul>
  </div>
</template>

<script>
import { getItems } from './services/zohoService.js';

export default {
  data() {
    return {
      items: [],
    };
  },
  async mounted() {
    this.items = await getItems();
  },
};
</script>

<style>
/* Optional styling */
h1 {
  font-family: Arial, sans-serif;
}
</style>