<script setup lang="ts">
const dialogNotification = defineModel<boolean>({default:false});

</script>

<template>
  <div>
    <v-dialog v-model="dialogNotification" max-width="40%">
      <template v-slot:default="{ isActive }">
        <v-card class="shadow-lg h-[60vh]">
          <v-card-title class="d-flex border-b border-black">
            <span class="font-bold text-green-700">notification</span>
            <v-spacer></v-spacer>
            <v-btn @click="isActive.value = false" variant="text">
              <Icon name="mdi:cancel-bold" class="size-6 text-red-500" />
            </v-btn>
          </v-card-title>
          <v-card-text>
            <div
              class="flex justify-center items-center w-full h-[calc(100%-15%)]"
            >
              <div class="text-center">
                <img
                  class="max-w-[70px] h-auto mx-auto"
                  src="/OthersLogo/noData.svg"
                  alt="no data"
                />
                <p class="font-bold text-gray-400">No Data</p>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </template>
    </v-dialog>
  </div>
</template>

<style scoped></style>
