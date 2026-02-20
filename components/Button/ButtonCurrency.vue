<script setup lang="ts">
const activeCurreny = ref<string>("khr");
const moneys = [
  { id: 1, text: "KHR", value: "khr" },
  { id: 2, text: "USD", value: "us" },
  { id: 3, text: "VND", value: "ca" },
  { id: 4, text: "THB", value: "fr" },
  { id: 4, text: "CHY", value: "de" },
];
</script>

<template>
  <div class="">
    <v-select
      class="currency"
      variant="outlined"
      :items="moneys"
      item-title="text"
      item-value="value"
      :model-value="activeCurreny"
      hide-details
    />
  </div>
</template>

<style scoped></style>
