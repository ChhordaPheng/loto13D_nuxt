<script setup lang="ts">
const activeTransaction = ref<string>("all") ;
const transactions = [
  { id: 1, text: "All", value: "all" },
  { id: 2, text: "Withdrawal", value: "withdraw" },
  { id: 3, text: "Transfer", value: "transfer" },
  { id: 4, text: "Commission", value: "commission" },
  { id: 5, text: "Bonus", value: "bonus" },
  { id: 5, text: "Balance", value: "banlance" },
];
</script>

<template>
  <div>
    <v-select
      class="transaction"
      variant="outlined"
      :items="transactions"
      item-title="text"
      item-value="value"
      :model-value="activeTransaction"
      hide-details
    />
  </div>
</template>

<style scoped></style>
