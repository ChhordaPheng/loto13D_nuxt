<script setup lang="ts">
const ModalLogOut = ref(false);
const router = useRouter();
function CloseModalLogOut() {
  ModalLogOut.value = false;
}
function clearCookies() {
  document.cookie.split(";").forEach((cookie) => {
    document.cookie = cookie
      .replace(/^ +/, "")
      .replace(/=.*/, "=;expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/");
  });
}
function GotoLogOut() {
  clearCookies();
  window.location.href = "/login";
}
</script>

<template>
  <div class="">
    <NuxtLink
      to="/Roulette"
      class="lg:pt-3 lg:pb-2 border-b-[1px] border-[#283745] flex justify-center items-center hover:bg-slate-700"
    >
      <div class="lg:p-1 2xl:py-5">
        <img src="public/OthersLogo/logo.png" alt="logo" />
      </div>
    </NuxtLink>
    <NuxtLink
      to="/Roulette"
      class="pb-2 lg:pt-5 grid justify-center items-center text-center hover:bg-slate-700"
    >
      <div class="p-1">
        <img class="pb-3" src="/public/OthersLogo/roulate.svg" alt="spin" />
        <p class="text-white font-medium">Roulette <br />13D</p>
      </div>
    </NuxtLink>
    <NuxtLink
      to="/cockFight"
      class="pb-4 grid justify-center items-center text-center hover:bg-slate-700"
    >
      <div class="p-1">
        <img class="pb-3" src="/public/OthersLogo/keno.svg" alt="spin" />
        <p class="text-white font-medium">Keno</p>
      </div>
    </NuxtLink>
    <NuxtLink
      to="/cockFight"
      class="py-1 grid justify-center items-center text-center hover:bg-slate-700"
    >
      <div class="p-1">
        <img class="pb-3" src="/public/OthersLogo/cockfight.svg" alt="spin" />
        <p class="text-white font-medium">
          Cock <br />
          Fight
        </p>
      </div>
    </NuxtLink>
  </div>

  <!-- modal log out  -->

  <v-dialog max-width="500">
    <template v-slot:activator="{ props: activatorProps }">
      <v-btn
        v-bind="activatorProps"
        color="surface-variant"
        text="Logout"
        variant="flat"
      >
        Logout<v-icon>mdi-logout</v-icon>
      </v-btn>
    </template>

    <template v-slot:default="{ isActive }">
      <v-card class="text-center pa-3" title="Do you want to logout?">
        <v-card-actions class="d-flex justify-center">
          <v-btn
            text="Cancel"
            class="px-3 py-1 !bg-gray-500 !rounded-sm text-white"
            @click="isActive.value = false"
          ></v-btn>
          <v-btn
            text="Logout"
            class="!bg-[#f14668] px-3 py-1 rounded-sm text-white ml-2"
            @click="GotoLogOut"
          ></v-btn>
        </v-card-actions>
      </v-card>
    </template>
  </v-dialog>

  <div
    v-if="ModalLogOut"
    class="bg-black bg-opacity-60 fixed inset-0 z-30 flex justify-center items-center"
  >
    <div class="bg-white p-5 rounded-lg w-4/12">
      <p class="text-black font-bold uppercase text-2xl">logout</p>
      <p class="text-black mt-3 text-lg">Do you want to logout?</p>
      <div class="flex mt-3 justify-end">
        <button
          @click="CloseModalLogOut"
          class="px-3 py-1 bg-gray-500 rounded-sm text-white"
        >
          Cancel
        </button>
        <button
          @click="GotoLogOut"
          class="bg-[#f14668] px-3 py-1 rounded-sm text-white ml-2"
        >
          Logout
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
