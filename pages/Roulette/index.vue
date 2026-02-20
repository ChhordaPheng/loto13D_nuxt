<script setup lang="ts">
import BettingBoard from "../../components/BettingBoard/BettingBoard.vue";
import type { Balls } from "../../Types/Roulette/Roulette";
import ballData from "~/data/Roulete/Roulete";

const value = ref(54);
let interval: NodeJS.Timeout | null = null;

onMounted(() => {
  interval = setInterval(() => {
    if (value.value === 0) {
      value.value = 54;
    } else {
      value.value --;
    }
  }, 1000);
});

onBeforeUnmount(() => {
  if (interval) {
    clearInterval(interval);
  }
});
const activeCoin = ref("coinPink");
const SetActiveCoin = (item: any) => {
  activeCoin.value = item;
};

// score board

const balls = ref<Balls[]>(ballData);

definePageMeta({
  layout: "main-layout",
});
</script>

<template>
  <div class="w-full h-full flex">
    <!-- sidebar  -->
    <div class="h-full w-full">
      <div class="flex h-full">
        <!-- bet invoice  -->

        <div class="w-[25%] 2xl:w-[24.5%] p-1">
          <BetInvoice />
        </div>

        <!-- full bet  -->

        <div class="w-full flex flex-col">
          <!-- bet  -->
          <div class="w-full h-[60%] 2xl:h-[56%] flex bg-[rgb(41,41,41)]">
            <!-- spin img  -->
            <div
              class="w-[50%] 2xl:h-[680px] flex justify-center items-center relative"
            >
              <div
                class="absolute top-2 ma-1 left-3 w-20 h-20 inset-0 flex items-center justify-center rounded-full"
              >
                <!-- <p class="text-red-500 font-bold text-4xl">{{ count }}</p> -->
                  <div class="text-center">
                    <v-progress-circular
                      :model-value="value"
                      :rotate="360"
                      :size="70"
                      :width="10"
                      color="green-accent-3"
                    >
                      {{ value }}
                    </v-progress-circular>
                  </div>
              </div>
              <img
                class="max-w-sm max-h-full object-contain lg:scale-[1] 2xl:scale-[1.6]"
                src="/public/OthersLogo/spin.png"
                alt="spin"
              />
            </div>

            <!-- betting board  -->

            <div class="w-[50%] bg-black">
              <BettingBoard />
            </div>
          </div>

          <!-- button  -->

          <div
            class="w-full h-[14%] border-[2px] border-gray-500 border-b-0 p-2"
          >
            <div class="flex w-full items-center justify-center h-full">
              <div class="flex items-center justify-between w-[50%]">
                <button
                  class="2xl:!h-[8vh] 2xl:!px-20 text-center 2xl:!text-[1.8vw] lg:!text-[1.7vw] 2xl:!w-[32.5%] bg-blue-800 text-white !text-3xl !py-3 !px-10 rounded-lg"
                >
                  {{ $t("button.repeat") }}
                </button>
                <button
                  class="2xl:lg:h-[8vh] text-center 2xl:px-20 2xl:text-[1.8vw] lg:text-[1.7vw] 2xl:w-[32.5%] bg-gray-500 text-white text-3xl py-3 px-10 rounded-lg"
                >
                  {{ $t("button.cancel") }}
                </button>
                <button
                  class="2xl:lg:h-[8vh] text-center 2xl:px-20 2xl:text-[1.8vw] lg:text-[1.7vw] 2xl:w-[32.5%] bg-green-700 text-white text-3xl py-3 px-12 rounded-lg"
                >
                  {{ $t("button.submit") }}
                </button>
              </div>
              <div class="w-[50%] h-[80%] justify-evenly flex items-center">
                <button
                  @click="SetActiveCoin('cointPink')"
                  :class="[
                    'HovercoinSadow 2xl:w-32 w-16 h-full flex justify-center items-center relative',
                    activeCoin === 'cointPink' ? 'coinSadow' : '',
                  ]"
                >
                  <span class="absolute font-extrabold 2xl:text-2xl"
                    >១ពាន់</span
                  >
                  <img src="/public/Coin/CoinPink.svg" alt="CoinPink" />
                </button>
                <button
                  @click="SetActiveCoin('cointGreen')"
                  :class="[
                    'HovercoinSadow 2xl:w-32 w-16 h-full flex justify-center items-center relative',
                    activeCoin === 'cointGreen' ? 'coinSadow' : '',
                  ]"
                >
                  <span class="absolute font-extrabold 2xl:text-2xl"
                    >៥ពាន់</span
                  >
                  <img src="/public/Coin/CoinGreen.svg" alt="CoinGreen" />
                </button>
                <button
                  @click="SetActiveCoin('cointPurple')"
                  :class="[
                    'HovercoinSadow 2xl:w-32 w-16 h-full flex justify-center items-center relative',
                    activeCoin === 'cointPurple' ? 'coinSadow' : '',
                  ]"
                >
                  <span class="absolute font-extrabold 2xl:text-2xl"
                    >១ម៉ឺន</span
                  >
                  <img src="/public/Coin/CoinPurple.svg" alt="CoinPurple" />
                </button>
                <button
                  @click="SetActiveCoin('cointYellow')"
                  :class="[
                    'HovercoinSadow 2xl:w-32 w-16 h-full flex justify-center items-center relative',
                    activeCoin === 'cointYellow' ? 'coinSadow' : '',
                  ]"
                >
                  <span class="absolute font-extrabold 2xl:text-2xl"
                    >៥ម៉ឺន</span
                  >
                  <img src="/public/Coin/CoinYellow.svg" alt="CoinYellow" />
                </button>
                <button
                  @click="SetActiveCoin('cointRed')"
                  :class="[
                    'HovercoinSadow 2xl:w-32 w-16 h-full flex justify-center items-center relative',
                    activeCoin === 'cointRed' ? 'coinSadow' : '',
                  ]"
                >
                  <span class="absolute font-extrabold 2xl:text-2xl"
                    >២០ម៉ឺន</span
                  >
                  <img src="/public/Coin/CoinRed.svg" alt="CoinRed" />
                </button>
                <button
                  @click="SetActiveCoin('cointBlue')"
                  :class="[
                    'HovercoinSadow 2xl:w-32 w-16 h-full flex justify-center items-center relative',
                    activeCoin === 'cointBlue' ? 'coinSadow' : '',
                  ]"
                >
                  <span class="absolute font-extrabold 2xl:text-2xl"
                    >៥០ម៉ឺន</span
                  >
                  <img src="/public/Coin/CoinBlue.svg" alt="CoinBlue" />
                </button>
              </div>
            </div>
          </div>

          <!-- score  -->
          <!-- flex -->
          <div class="w-full grid grid-cols-4  h-full 2xl:h-full">
            <!-- table score  -->
            <!-- w-[75%] -->
            <div class="col-span-3  h-full">
              <div
                class="grid grid-cols-21 border-2 border-gray-500 border-r-0 relative h-full"
              >
                <span
                  style="place-content: center"
                  class="w-full h-full text-center text-[6vw] font-bold font-6vh text-[#1f1f1f17] uppercase absolute"
                  >{{ $t("menu.roulette") }}</span
                >
                <div
                  v-for="(ball, index) in balls"
                  :key="index"
                  class="border border-gray-300 p-[0px] flex justify-center 2xl:p-0"
                >
                  <span
                    class="flex items-center justify-center 2xl:w-14 2xl:h-14 w-8 h-8 rounded-full text-white font-bold 2xl:text-[35px]"
                    :style="{ backgroundColor: ball.color }"
                  >
                    {{ ball.num !== null ? ball.num : "" }}
                  </span>
                </div>
              </div>
            </div>
            <!-- color  -->
            <!-- w-[25%] -->
            <div class=" h-full border-2 border-gray-500 flex flex-col">
              <div
                class="flex items-center justify-between px-3 py-1 border flex-grow"
              >
                <div
                  class="text-red-500 font-bold text-2xl capitalize 2xl:text-4xl"
                >
                  {{ $t("color.red") }}
                </div>
                <div class="text-red-500 font-bold text-2xl 2xl:text-4xl">
                  22
                </div>
              </div>
              <div
                class="flex items-center justify-between px-3 py-1 border flex-grow"
              >
                <div
                  class="text-black font-bold text-2xl capitalize 2xl:text-4xl"
                >
                  {{ $t("color.black") }}
                </div>
                <div class="text-black font-bold text-2xl 2xl:text-4xl">19</div>
              </div>
              <div
                class="flex items-center justify-between px-3 py-1 border flex-grow"
              >
                <div
                  class="text-green-500 font-bold text-2xl capitalize 2xl:text-4xl"
                >
                  {{ $t("color.zero") }}
                </div>
                <div class="text-green-500 font-bold text-2xl 2xl:text-4xl">
                  19
                </div>
              </div>
              <div
                class="flex items-center justify-between px-3 py-1 border flex-grow"
              >
                <div
                  class="text-black font-bold text-2xl capitalize 2xl:text-4xl"
                >
                  {{ $t("line.lineA") }}
                </div>
                <div class="text-black font-bold text-2xl 2xl:text-4xl">9</div>
              </div>
              <div
                class="flex items-center justify-between px-3 py-1 border flex-grow"
              >
                <div
                  class="text-black font-bold text-2xl capitalize 2xl:text-4xl"
                >
                  {{ $t("line.lineB") }}
                </div>
                <div class="text-black font-bold text-2xl 2xl:text-4xl">15</div>
              </div>
              <div
                class="flex items-center justify-between px-3 py-1 border flex-grow"
              >
                <div
                  class="text-black font-bold text-2xl capitalize 2xl:text-4xl"
                >
                  {{ $t("line.LineC") }}
                </div>
                <div class="text-black font-bold text-2xl 2xl:text-4xl">19</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.grid-cols-21 {
  grid-template-columns: repeat(21, 1fr);
}

.coinSadow {
  filter: drop-shadow(0.1em 0.75em 0.3em #fd5d9c);
  animation: glow-animation 0.5s ease-in-out infinite alternate;
}

.coinSadow.active {
  filter: drop-shadow(0.1em 0.75em 0.3em #fd5d9c);
  animation: glow-animation 0.5s ease-in-out infinite alternate;
}
.HovercoinSadow:hover {
  filter: drop-shadow(0.1em 0.75em 0.3em #fd5d9c);
  animation: glow-animation 0.5s ease-in-out infinite alternate;
}
@keyframes glow-animation {
  from {
    filter: drop-shadow(0.1em 0.75em 0.3em #fd5d9c);
  }

  to {
    filter: drop-shadow(0.1em 0.75em 0.3em #ffdd20);
  }
}
.v-progress-circular {
  margin: 1rem;
}
.v-progress-circular__content {
  color: red;
  font-size: 40px;
  font-weight: bolder;
}
@media screen and (max-width: 1537px) {
  .v-progress-circular__overlay {
    padding: 10px;
  };
};
.v-progress-circular__underlay{
    color: rgba(160, 159, 159, 0.39);
  }
</style>
