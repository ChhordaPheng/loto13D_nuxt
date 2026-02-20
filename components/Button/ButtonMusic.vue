<script setup lang="ts">
const musics = [
  { text: "Hayday", value: "hayDay" },
  { text: "Steven Universe", value: "stevenUniverse" },
  { text: "Sebonzakura", value: "Sebonzakura" },
  { text: "Narcos", value: "Narcos" },
  { text: "YT2mp", value: "YT2mp" },
];
</script>

<template>
  <v-select
    class="w-48"
    variant="outlined"
    hide-details
    item-title="text"
    item-value="value"
    model-value="hayDay"
    :items="musics"
  />
</template>

<style scoped></style>
