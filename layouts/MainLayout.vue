<script setup lang="ts">

</script>

<template>
  <div class="w-full h-[100dvh] flex">
      <aside class="bg-[rgb(0,21,41)] h-full lg:w-[105px] w-[7%] max-w-28 flex flex-col justify-between">
          <Sidebar />
      </aside>
      <main class="flex w-full flex-col">
          <nav class="w-full flex border lg:min-h-[95px]">
              <Navbar />
          </nav>
          <div class="w-100 h-[92%] 2xl:h-[calc(100dvh-100px)] lg:overflow-hidden" >
              <NuxtPage/>
          </div>
      </main>
  </div>
</template>

<style lang="scss" scoped></style>
