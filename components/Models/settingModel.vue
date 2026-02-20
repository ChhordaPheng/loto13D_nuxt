<script setup lang="ts">
import LanguageButton from "~/components/Button/ButtonLanguage.vue";
import MusicButton from "~/components/Button/ButtonMusic.vue";

const dialogSetting = defineModel<boolean>({default:false})
</script>

<template>
  <div> 
    <v-dialog v-model="dialogSetting" max-width="500">

      <template v-slot:default="{ isActive }">
        <v-card class="rounded-lg">
          <v-card-title
            class="bg-[#028e6c] darken-2 white--text justify-center"
          >
            <v-row align="center" class="py-3" justify="space-between">
              <v-col
                cols="7"
                class="d-flex justify-end text-white font-bold text-2xl"
              >
                Setting
              </v-col>
              <v-col class="d-flex justify-end">
                <v-btn
                  @click="isActive.value = false"
                  icon
                  variant="text"
                  class="text-white "
                  style="
                    width: 20px;
                    height: 20px;
                    background-color: rgb(4, 102, 78);
                  "
                >
                  <v-icon class="btn-cancel">mdi-close</v-icon>
                </v-btn>
              </v-col>
            </v-row>
          </v-card-title>
          <v-card-text>
            <v-row class="d-flex" align="center">
              <v-col cols="3" class="font-bold"> {{ $t("setting.language") }} </v-col>
              <v-col cols="4">
                <LanguageButton />
              </v-col>
            </v-row>
            <v-row class="d-flex" align="center">
              <v-col cols="3" class="font-bold my-0 py-0"> {{ $t("setting.music") }} </v-col>
              <v-col cols="9" class="py-0 my-0">
                <MusicButton />
              </v-col>
            </v-row>
            <v-row class="d-flex" align="center">
              <v-col cols="3" class="font-bold my-0 py-0"> {{ $t("setting.music") }} </v-col>
              <v-col cols="9">
                <input
                  class="w-full"
                  type="range"
                  min="1"
                  max="500"
                  value="50"
                />
              </v-col>
            </v-row>
            <v-row class="d-flex" align="center">
              <v-col cols="3" class="font-bold my-0 py-0"> {{ $t("setting.volume") }} </v-col>
              <v-col cols="9" class="py-2">
                <input
                  class="w-full"
                  type="range"
                  min="1"
                  max="500"
                  value="200"
                />
              </v-col>
            </v-row>
            <v-row class="d-flex" align="center">
              <v-col cols="3" class="font-bold my-0 py-0"> {{ $t("setting.voice") }} </v-col>
              <v-col cols="9">
                <input
                  class="w-full"
                  type="range"
                  min="1"
                  max="500"
                  value="100"
                />
              </v-col>
            </v-row>
            <v-row class="d-flex" align="center">
              <v-col cols="3" class="font-bold py-0"> {{ $t("setting.specialBet") }} </v-col>
              <v-col cols="9" class="py-2">
                <input type="checkbox" min="1" />
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-actions
            class="bg-[#028e6c] overflow-hidden darken-2 white--text justify-center"
          >
            <v-row class="py-4 d-flex" align="center" justify="center">
              <v-btn
                @click="isActive.value = false"
                class="text-white bg-red-500"
                style="background-color: rgb(241, 70, 104)"
                >Cancel</v-btn
              >
              <v-btn
                @click="isActive.value = false"
                class="text-white bg-red-500 mx-2"
                style="background-color:rgb(72,199,142)"
                >Confirm</v-btn
              >
            </v-row>
          </v-card-actions>
        </v-card>
      </template>
      
    </v-dialog>
  </div>

</template>

<style scoped>
.btn-cancel {
  font-size: 14px;
}
</style>
