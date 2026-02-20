<script setup lang="ts">
const dialogPrint = defineModel<boolean>({ default: false });

const printPage = () => {
  window.print();
};
</script>

<template>
  <div>
      <v-dialog v-model="dialogPrint" max-width="390">
        <template v-slot:default="{ isActive }">
          <v-card class="!bg-[#f3f3f3] pa-6">
            <v-card class="!bg-gray-300 pa-3">
              <v-card class="pa-3 !bg-white">
                <v-row class="d-flex align-center">
                  <v-col>
                    <v-img
                      width="80"
                      src="../../public/OthersLogo/mt-logo-dark.png"
                    />
                  </v-col>
                  <v-col class="">
                    <div class="text-center">
                      <h1 class="uppercase font-bold text-2xl text-[21px]">
                        mt54 13d
                      </h1>
                      <p class="font-bold text-[11px] cursor-pointer">
                        http://mt-roulette13d.com
                      </p>
                    </div>
                  </v-col>
                </v-row>
                <v-row class="py-5 h-16 d-flex justify-center">
                  <img class="w-3" src="/OthersLogo/ball.svg" alt="" />
                  <img class="w-3" src="/OthersLogo/ball.svg" alt="" />
                  <img class="w-3" src="/OthersLogo/ball.svg" alt="" />
                  <p class="h1 uppercase mx-2 font-bold text-2xl text-[21px]">
                    receipt
                  </p>
                  <img class="w-3" src="/OthersLogo/ball.svg" alt="" />
                  <img class="w-3" src="/OthersLogo/ball.svg" alt="" />
                  <img class="w-3" src="/OthersLogo/ball.svg" alt="" />
                </v-row>
                <p class="font-light text-[13px] uppercase text-center">
                  rnd20240818spn1#236
                </p>
                <v-row
                  style="padding: 0"
                  class="flex mx-1 h-10 justify-between text-[12px] border-b-2 mt-2 border-gray-400"
                >
                  <v-col>
                    <p class="uppercase font-medium">#dlt12482ll</p>
                  </v-col>
                  <v-col class="text-end">
                    <p>2024-08-18</p>
                  </v-col>
                </v-row>
                <v-row
                  class="h-10 flex justify-between mx-2 font-medium text-[14px] border-b-2 border-dotted mt-2 border-gray-400"
                >
                  <v-col>
                    <p class="">Number</p>
                  </v-col>
                  <v-col class="text-center">
                    <p>Bet</p>
                  </v-col>
                  <v-col class="text-end">
                    <p>Win/Lost</p>
                  </v-col>
                </v-row>
                <v-row
                  style="padding: 0"
                  class="h-10 flex justify-between pb-5 mx-2 text-[14px] border-b-2 border-dashed mt-2 border-gray-400"
                >
                  <v-col>
                    <p class="font-bold text-[12px] uppercase">zero</p>
                  </v-col>
                  <v-col cols="6" class="text-center">
                    <p>1,000.00៛ x 12</p>
                  </v-col>
                  <v-col class="text-end">
                    <p>0.00៛</p>
                  </v-col>
                </v-row>
                <v-row class="mx-1 d-flex justify-between h-8">
                  <v-col>
                    <p class="uppercase text-[12px] font-bold">total amount</p>
                  </v-col>
                  <v-col class="text-end">
                    <p class="uppercase text-[13px]">usd 0</p>
                  </v-col>
                </v-row>
                <v-row class="d-flex align-center justify-between">
                  <v-col>
                    <p class="text-sm font-bold">Approved by:</p>
                    <p class="uppercase text-xs">ittestaa002</p>
                  </v-col>
                  <v-col>
                    <img
                      class="w-16 float-end"
                      src="/public/OthersLogo/QRcode.svg"
                      alt=""
                    />
                  </v-col>
                </v-row>
              </v-card>
            </v-card>
            <v-row class="d-flex items-center justify-center pt-7 pb-4">
              <v-btn
                class="py-2 px-4 !bg-[#6B6B6B] rounded-md text-white mr-3"
                text="Cancel"
                @click="isActive.value = false"
              ></v-btn>
              <v-btn
                class="py-2 px-4 !bg-green-800 rounded-md text-white"
                text="Print"
                @click="printPage"
              ></v-btn>
            </v-row>
          </v-card>
        </template>
      </v-dialog>
  </div>
</template>

<style >
.v-overlay__scrim {
  background-color: black !important;
  opacity: 0.5 !important;
}
</style>
