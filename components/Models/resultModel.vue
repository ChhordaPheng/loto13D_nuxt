<script setup lang="ts">
const dialogResult = defineModel<boolean>({ default: false });
const print = () => {
  window.print();
};
</script>

<template>
  <div>
    <v-dialog v-model="dialogResult" max-width="800">
      <template v-slot:default="{ isActive }">
        <v-card>
          <v-card-title
            class="bg-[#028e6c] darken-2 white--text justify-center"
          >
            <v-row align="center" class="py-3" justify="space-between">
              <v-col
                cols="11"
                class="uppercase text-center d-flex justify-center text-white font-bold"
              >
                round no: rnd20240819spn1#235
              </v-col>
              <v-col cols="1" class="d-flex justify-end">
                <v-btn
                  @click="isActive.value = false"
                  icon
                  variant="text"
                  class="text-white"
                  style="
                    width: 20px;
                    height: 20px;
                    background-color: rgb(4, 102, 78);
                  "
                >
                  <v-icon size="15" class="btn-cancel">mdi-close</v-icon>
                </v-btn>
              </v-col>
            </v-row>
          </v-card-title>
          <v-card class="pa-5 overflow-auto">
            <v-card class="pa-3" style="background-color: rgb(219, 219, 219)">
              <v-card-title
                class="d-flex justify-center align-center"
                style="background-color: rgb(237, 237, 237)"
              >
                <img
                  class="max-w-[400px]"
                  src="~/public/OthersLogo/spin.png"
                  alt="spin"
                />
              </v-card-title>
              <v-card-text class="pa-0">
                <div class="flex justify-center items-center">
                  <span
                    class="flex justify-center items-center text-white bg-black rounded-full w-[65px] h-[65px] text-[45px] font-bold"
                  >
                    <span>11</span>
                  </span>
                </div>
              </v-card-text>
              <v-card-actions>
                <v-table class="w-full bg-white text-center font-bold">
                  <thead>
                    <th
                      @click="print"
                      class="cursor-pointer bg-[#028e6c] text-white border"
                    >
                      <Icon class="size-5" name="fluent:print-28-filled" />
                    </th>
                    <th class="bg-[#028e6c] text-white p-2 border">No</th>
                    <th class="bg-[#028e6c] text-white p-2 border">Order No</th>
                    <th class="bg-[#028e6c] text-white p-2 border">Bet Type</th>
                    <th class="bg-[#028e6c] text-white p-2 border">Odds</th>
                    <th class="bg-[#028e6c] text-white p-2 border">Bet</th>
                    <th class="bg-[#028e6c] text-white p-2 border">
                      Commission
                    </th>
                    <th class="bg-[#028e6c] text-white p-2 border">Win/Lost</th>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="border p-2">
                        <input type="checkbox" name="print" id="print" />
                      </td>
                      <td class="border p-2">1</td>
                      <td class="border p-2 uppercase">
                        0013031B28666ll#35652
                      </td>
                      <td class="border p-2">straight[3]</td>
                      <td class="border p-2">12</td>
                      <td class="border p-2">1,000.00</td>
                      <td class="border p-2">0.00</td>
                      <td class="border p-2 text-red-500">-1,000.00</td>
                    </tr>
                    <tr>
                      <td class="border p-2 text-right pr-2" colspan="5">
                        Total
                      </td>
                      <td class="border p-2">1,000.00</td>
                      <td class="border p-2">0.00</td>
                      <td class="border p-2">-1,000.00</td>
                    </tr>
                  </tbody>
                </v-table>
              </v-card-actions>
            </v-card>
          </v-card>
        </v-card>
      </template>
    </v-dialog>
  </div>
</template>

<style>
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-thumb {
  background-color: rgb(163, 160, 160);
  /* border: .25em solid red; */
  border-radius: 100vw;
}
/* ::-webkit-scrollbar-track {
  border-radius: 100vw;
  background-color: greenyellow;
  margin-block: 0.5em;
} */
</style>
