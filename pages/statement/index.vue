<script setup lang="ts">
import Transaction from "~/components/Button/ButtonTransaction.vue";
import Calendar from "~/components/Button/ButtonCalendar.vue";
import Currency from "~/components/Button/ButtonCurrency.vue";
import ButtonDay from "~/components/Button/ButtonDay.vue";
import resultModel from "~/components/Models/resultModel.vue";

const showResultModel = ref(false);

const print = () => {
  window.print();
};

definePageMeta({
  layout: "main-layout",
});
</script>

<template>
  <div class="flex justify-between pl-2 mt-2">
    <div class="flex gap-[14px]">
      <Transaction />
      <Calendar />
      <Currency />
    </div>
    <div class="">
      <ButtonDay label="today" bgColor="bg-[#00809d]" />
      <ButtonDay label="yesterday" bgColor="bg-orange-400" />
      <ButtonDay label="week" bgColor="bg-red-500" />
    </div>
  </div>
  <!-- table  -->
  <div class="">
    <table class="w-full mt-2">
      <thead>
        <tr>
          <th class="bg-green-700 text-white text-center p-2 border">
            {{ $t("statementMenu.no") }}
          </th>
          <th class="bg-green-700 text-white text-center p-2 border">
            {{ $t("statementMenu.roundingNo") }}
          </th>
          <th class="bg-green-700 text-white text-center p-2 border">
            {{ $t("statementMenu.loginID") }}
          </th>
          <th class="bg-green-700 text-white text-center p-2 border">
            {{ $t("statementMenu.account") }}
          </th>
          <th class="bg-green-700 text-white text-center p-2 border">
            {{ $t("statementMenu.game") }}
          </th>
          <th class="bg-green-700 text-white text-center p-2 border">
            {{ $t("statementMenu.currency") }}
          </th>
          <th class="bg-green-700 text-white text-center p-2 border">
            {{ $t("statementMenu.bet") }}
          </th>
          <th class="bg-green-700 text-white text-center p-2 border">
            {{ $t("statementMenu.validBet") }}
          </th>
          <th class="bg-green-700 text-white text-center p-2 border">
            {{ $t("statementMenu.commission") }}
          </th>
          <th class="bg-green-700 text-white text-center p-2 border">
            {{ $t("statementMenu.result") }}
          </th>
          <th class="bg-green-700 text-white text-center p-2 border">
            {{ $t("statementMenu.winLost") }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="bg-gray-100">
          <td class="font-bold text-center border p-1">1</td>
          <td class="font-bold text-center border p-1 uppercase">
            rnd20240818spn1#236
          </td>
          <td class="font-bold text-center border p-1 uppercase">
            ittestaa002
          </td>
          <td class="font-bold text-center border p-1 uppercase">player002</td>
          <td class="font-bold text-center border p-1">Lotto</td>
          <td class="font-bold text-center border p-1 uppercase">khr</td>
          <td class="font-bold text-center border p-1">1,000.00</td>
          <td class="font-bold text-center border p-1">1,000.00</td>
          <td class="font-bold text-center border p-1">0.00</td>
          <td
            class="font-bold text-center border p-1 justify-center items-center flex"
          >
            <button
              @click="showResultModel = true"
              class="bg-black text-white rounded-full w-[32px] h-[32px] justify-center items-center flex"
            >
              11
            </button>
          </td>
          <!-- modal in result  -->
          <resultModel v-model="showResultModel" />

          <td class="font-bold text-center border p-1 text-red-500">
            -1,000.00
          </td>
        </tr>
        <tr class="bg-gray-100">
          <td class="font-bold text-right border p-1" colspan="6">Sub Total</td>
          <td class="font-bold text-center border p-1">1,000.00</td>
          <td class="font-bold text-center border p-1">1,000.00</td>
          <td class="font-bold text-center border p-1">0.00</td>
          <td class="font-bold text-center border p-1 text-red-500" colspan="2">
            -1,000.00
          </td>
        </tr>
        <tr class="bg-gray-100">
          <td class="font-bold text-right border p-1" colspan="6">Total</td>
          <td class="font-bold text-center border p-1">1,000.00</td>
          <td class="font-bold text-center border p-1">1,000.00</td>
          <td class="font-bold text-center border p-1">0.00</td>
          <td class="font-bold text-center border p-1" colspan="2">
            -1,000.00
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped></style>
