<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t, locale } = useI18n();
const activeLanguage = ref<string>("en");
const langList = [
  { id: 1, key: "km", text: "ខ្មែរ" },
  { id: 2, key: "en", text: "English" },
  { id: 3, key: "th", text: "ภาษาไทย" },
  { id: 4, key: "vn", text: "tiếng Việt" },
  { id: 5, key: "ch", text: "中文" },
];
const changeLanguage = (key: string) => {
  locale.value = key;
  activeLanguage.value = key;
};
</script>

<template>
  <v-select
    class="language"
    variant="outlined"
    :items="langList"
    item-title="text"
    item-value="key"
    :model-value="activeLanguage"
    hide-details
    @update:modelValue="changeLanguage"
  />
</template>

<style scoped></style>
