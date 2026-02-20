<script setup lang="ts">
import { lastGamesData, InvoiceData } from "~/data/BetInvoice/BetInvoice";
import dialogPrint from '~/components/Models/printModel.vue';

const lastGames = ref(lastGamesData);

const invoices = ref(InvoiceData);

const showDialogPrint = ref(false);
</script>

<template>
  <div>
    <div class="betInvoice">
      <div class="text-white p-3 bg-green-800 font-bold">
        <p>{{ $t("betInvoice.invoice") }}</p>
      </div>
      <div class="p-3 font-bold">
        <p class="uppercase">rnd20240812spn#207</p>
        <p>{{ $t("betInvoice.outStanding") }} : 0.00</p>
      </div>
    </div>
    <!-- recent order -->
    <div class="recentOrder">
      <div class="p-3 bg-green-100 font-bold uppercase">
        <p>{{ $t("betInvoice.recentOrder") }}</p>
      </div>
      <div class="relative max-h-[45dvh] overflow-auto">
        <div class="" v-for="invoice in invoices" :key="invoice.id">
          <div class="flex justify-between p-3 bg-[rgb(249,249,249)]">
            <p class="uppercase font-bold text-blue-900">
              {{ invoice.invoice_name }}
            </p>
            <button @click="showDialogPrint = true">
              <Icon class="size-5 text-gray-500" name="fluent:print-28-filled" />
            </button>
          </div>

          <dialogPrint v-model="showDialogPrint" />
           
          <div class="">
            <div
              class="px-3 py-1 flex justify-between items-center hover:bg-slate-100"
              v-for="num in invoice.numbers"
              :key="num.id"
            >
              <div
                class="flex justify-center items-center"
              >
                <span>
                  <input
                    class="size-4"
                    type="checkbox"
                  />
                </span>
                <label class="font-bold ml-1 text-sm uppercase w-[50px]">
                  {{ num.number }}
                </label>
              </div>
              <div class="text-xs flex items-center w-[33%]">
                {{ num.amount }}
              </div>
              <div class="text-red-500 text-sm font-medium">
                {{ num.win_amount }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="p-3 bg-green-100 font-bold uppercase">
        <p>{{ $t("betInvoice.lastGame") }}</p>
      </div>
      <div
        class="py-1 flex justify-between items-center"
        v-for="lastGame in lastGames"
        :key="lastGame.id"
      >
        <div class="flex justify-center items-center">
          <label class="font-bold ml-1 text-sm uppercase">
            {{ lastGame.invoice_name }}
          </label>
        </div>
        <div class="text-sm font-medium">
          {{ lastGame.color !== "" ? lastGame.color : "--" }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
