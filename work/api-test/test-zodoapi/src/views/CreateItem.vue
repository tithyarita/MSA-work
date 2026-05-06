<template>
  <div>
    <h2>Create New Item</h2>
    <form @submit.prevent="submitItem">
      <input v-model="name" placeholder="Name" required />
      <input v-model="sku" placeholder="SKU" required />
      <input v-model.number="rate" placeholder="Rate" required />
      <input v-model="description" placeholder="Description" />
      <input v-model.number="stock" placeholder="Stock" required />
      <button type="submit">Create Item</button>
    </form>
  </div>
</template>

<script>
import { ref } from "vue";
import zohoService from "../services/zoho.js";

export default {
  setup() {
    const name = ref("");
    const sku = ref("");
    const rate = ref(0);
    const description = ref("");
    const stock = ref(0);

    const submitItem = async () => {
      try {
        await zohoService.createItem({ name: name.value, sku: sku.value, rate: rate.value, description: description.value, stock: stock.value });
        alert("Item created!");
        name.value = sku.value = description.value = "";
        rate.value = stock.value = 0;
      } catch (err) {
        console.error(err);
        alert("Error creating item");
      }
    };

    return { name, sku, rate, description, stock, submitItem };
  }
};
</script>