<script setup lang="ts">
import useAvatarStore from "~/stores/profile";
import type { Avatar } from "~/Types/Navbar/Navbar";

const avatarStore  = useAvatarStore();
const visible = ref(false);
const selectedAvatar = ref<Avatar>();
const confirmedAvatar = ref<Avatar>();
// const image = ref(avatarStore.avatars.value[0].imgPath);
const tab = ref(true);
const dialogProfile = defineModel<boolean>({ default: false });
const activePopUp = ref("profile");
const setActivePopUp = (data: any) => {
  data.value = data;
};
// Function to select an avatar

function selectAvatar(avatar: Avatar) {
  selectedAvatar.value = avatar;
  
}
// Function to confirm the selected avatar

function confirmAvatar() {
  if (selectedAvatar.value) {
    confirmedAvatar.value = selectedAvatar.value;
    visible.value = false;
  }
};
const isActive = ref(false)
onMounted(() => {
  avatarStore.loadAvatars(); 
});
</script>

<template>
  <v-dialog v-model="dialogProfile" max-width="800">
    <v-card>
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
                  @click="isActive = false"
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
          <v-card-text style="background-color: rgb(253, 253, 245)">
            <v-tabs v-model="tab" class="mb-5">
              <v-tab value="picture">Pictures</v-tab>
              <v-tab value="password">Password</v-tab>
            </v-tabs>
            <v-tabs-window v-model="tab">
              <v-tabs-window-item value="picture" width="10px">
                <v-card>
                  <v-row>
                    <v-col
                      cols="8"
                      class="bg-[#f1f3e6] rounded-sm flex flex-row justify-evenly items-center"
                    >
                      <v-avatar size="x-large" v-for="avatar in avatarStore.avatars" :key="avatar.id">
                        <v-img
                          :src="avatar.imgPath"
                          :key="avatar.id"
                          class="rounded-full"
                          :alt="avatar.alt"
                          style="border: 2px solid white;"
                          :class="[
                            'avatar hover:!bg-[#00D1B2] rounded-full shadow-lg max-w-60px max-h-60px bg-[#ccc] !border-2 !border-white',
                            selectedAvatar?.id === avatar.id
                              ? '!bg-[#00D1B2]'
                              : '!bg-gray-300',
                          ]"
                        @click="selectAvatar(avatar)"
                        />
                      </v-avatar>
                    </v-col>
                    <v-col>
                      <v-card style="background-color: rgb(240, 243, 234);" >
                        <v-card-text class="flex justify-center py-2 mx-4 border-b">
                          <v-avatar size="x-large">
                            <v-img
                              @click="visible = false"
                              :src="selectedAvatar?.imgPath"
                              style="border: 2px solid white; "
                              class=" rounded-full !bg-gray-300"
                              alt="profile"
                            />
                          </v-avatar>
                        </v-card-text>
                        <v-card-text>
                          <p
                            class="id uppercase text-center font-bold py-2 border-b border-gray-500"
                          >
                            id: ittestaa002
                          </p>
                          <p class="id uppercase text-center font-bold pt-2">
                            balance:
                          </p>
                          <p
                            class="id uppercase font-bold pb-2 border-b border-gray-500"
                          >
                            khr : 161,000.00
                          </p>
                          <p class="id uppercase text-center font-bold pt-2">
                            Email:
                          </p>
                        </v-card-text>
                      </v-card>
                    </v-col>
                  </v-row>
                </v-card>
              </v-tabs-window-item>

              <v-tabs-window-item value="password">
                <v-form>
                  <label class="font-bold">Old password</label>
                  <v-text-field
                    class="py-2"
                    label="password"
                    variant="solo-filled"
                  ></v-text-field>
                  <label class="font-bold">New password</label>
                  <v-text-field
                    class="py-2"
                    label="password"
                    variant="solo-filled"
                  ></v-text-field>
                  <label class="font-bold">Confirm password</label>
                  <v-text-field
                    class="py-2"
                    label="password"
                    variant="solo-filled"
                  ></v-text-field>
                </v-form>
              </v-tabs-window-item>
            </v-tabs-window>
            </v-card-text>

          </v-card>
  </v-dialog>
</template>

<style>
.custom-container .v-input__control,
.custom-container .v-input__slot,
.custom-container .v-input__inner {
  margin: 0 !important;
  padding: 0 !important;
}
.v-input__details {
  display: none;
}
.custom-container .v-text-field {
  margin-bottom: 0 !important;
}
</style>
