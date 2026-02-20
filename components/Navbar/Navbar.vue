<script setup lang="ts">
import useAvatarStore from "~/stores/profile";
import type { Avatar } from "~/Types/Navbar/Navbar";
import { navbarData } from "~/data/Navbar/Navbar";
import dialogNotification from "~/components/Models/notificationModel.vue";
import dialogSetting from "~/components/Models/settingModel.vue";
import dialogProfile from "~/components/Models/ProfileModel.vue";

const open = ref(false);
const activeTap = ref(true);
const submitAction = () => {
  open.value = false;
};

//setting

const showSetting = ref(false);
function closeSetting() {
  showSetting.value = false;
}

// active on navbar

const active = ref("home");
const showDialogSetting = ref(false);
const showDialogNotification = ref(false);
const setActive = (item: string) => {
  active.value = item;
  if (item === "fullScreen") {
    toggleFullscreen();
  }

  const selectedNavbar = navbarData.find((navbar) => navbar.value === item);
  if (selectedNavbar && selectedNavbar.title === "setting") {
    showDialogSetting.value = true;
  } else if (selectedNavbar && selectedNavbar.title === "notification") {
    showDialogNotification.value = true;
  }
};

// full screen

const toggleFullscreen = () => {
  const docElm = document.documentElement as HTMLElement & {
    webkitRequestFullscreen?: () => void;
    mozRequestFullScreen?: () => void;
    msRequestFullscreen?: () => void;
  };

  if (!document.fullscreenElement) {
    if (docElm.requestFullscreen) {
      docElm.requestFullscreen();
    } else if (docElm.webkitRequestFullscreen) {
      // Chrome, Safari, Opera
      docElm.webkitRequestFullscreen();
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.exitFullscreen) {
      // Chrome, Safari, Opera
      document.exitFullscreen();
    }
  }
};

// active on pop up profile

const activePopUp = ref("profile");
const setActivePopUp = (data: any) => {
  data.value = data;
};

// dialog Notification
const tab = ref(true);
const showProfileDialog = ref(false);
const avatarStore = useAvatarStore();
const image = ref("");
// Reactive state variables
const selectedAvatar = ref<Avatar>();
const confirmedAvatar = ref<Avatar>();
const visible = ref(true);

// Function to select an avatar
function selectAvatar(avatar: Avatar) {
  selectedAvatar.value = avatar;
}

// Function to confirm the selected avatar
function confirmAvatar() {
  if (selectedAvatar.value) {
    confirmedAvatar.value = selectedAvatar.value;
    image.value = confirmedAvatar.value?.imgPath;
  }
  showProfileDialog.value = false;
}
onMounted(() => {
  avatarStore.loadAvatars();
  watch(
    () => avatarStore.avatars,
    (newAvatars) => {
      if (newAvatars.length > 1) {
        image.value = newAvatars[1].imgPath;
      }
    },
    { immediate: true } 
  );
});
function handleShowProfileDialog() {
  showProfileDialog.value = true;
}
</script>

<template>
  <div class="w-full border h-100">
    <!-- profile  -->
    <nav class="bg-white border-gray-200 h-100">
      <div class="d-flex flex-wrap items-center justify-between h-100">
        <div class="d-flex items-center justify-center p-2">
          <v-avatar variant="text" size="65px" class="mr-2">
            <v-img
              @click="handleShowProfileDialog"
              rounded="circle"
              style="border: 2px solid green"
              :src="image"
              class="rounded-full border-2 border-green-700"
              alt="profile"
            />
          </v-avatar>
          <!-- <dialogProfile v-model="showProfileDialog" /> -->
          <div>
            <v-dialog v-model="showProfileDialog" max-width="800">
              <template v-slot:default="{ isActive }">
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
                          <v-icon size="15" class="btn-cancel"
                            >mdi-close</v-icon
                          >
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
                              class="bg-[#f1f3e6] flex flex-row justify-evenly items-center"
                            >
                              <v-avatar
                                size="x-large"
                                rounded="circle"
                                v-for="avatar in avatarStore.avatars"
                                :key="avatar.id"
                              >
                                <v-img
                                  :src="avatar.imgPath"
                                  :key="avatar.id"
                                  @click="selectAvatar(avatar)"
                                  :alt="avatar.alt"
                                  :class="[
                                    'avatar hover:!bg-[#00D1B2] shadow-lg max-w-60px max-h-60px bg-[#ccc] !rounded-full !border-2 !border-white',
                                    selectedAvatar?.id === avatar.id
                                      ? '!bg-[#00D1B2]'
                                      : '!bg-gray-300',
                                  ]"
                                />
                              </v-avatar>
                            </v-col>
                            <v-col>
                              <v-card
                                style="background-color: rgb(240, 243, 234)"
                              >
                                <v-card-text
                                  class="flex justify-center py-2 mx-4 border-b"
                                >
                                  <v-avatar size="x-large">
                                    <v-img
                                      @click="visible = false"
                                      :src="selectedAvatar?.imgPath"
                                      rounded="circle"
                                      style="border: 2px solid white"
                                      class="h-16 w-16 !bg-gray-300 !rounded-full !border-2 !border-white"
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
                                  <p
                                    class="id uppercase text-center font-bold pt-2"
                                  >
                                    balance:
                                  </p>
                                  <p
                                    class="id uppercase font-bold pb-2 border-b border-gray-500"
                                  >
                                    khr : 161,000.00
                                  </p>
                                  <p
                                    class="id uppercase text-center font-bold pt-2"
                                  >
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
                        @click="confirmAvatar()"
                        class="text-white bg-red-500 mx-2"
                        style="background-color: rgb(72, 199, 142)"
                        >Confirm</v-btn
                      >
                    </v-row>
                  </v-card-actions>
                </v-card>
              </template>
            </v-dialog>
          </div>

          <span
            class="self-center whitespace-nowrap text-black uppercase font-bold"
          >
            <p class="text-2xl">ittestaa002</p>
            <p class="text-lg">224,000,00 khr</p>
          </span>
        </div>
        <button
          data-collapse-toggle="navbar-default"
          type="button"
          class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-default"
          aria-expanded="false"
        >
          <span class="sr-only">Open main menu</span>
        </button>

        <!-- navbar  -->

        <div>
          <v-container
            fluid
            class="pa-0 hidden w-full md:block md:w-auto h-100"
            id="navbar-default"
          >
            <v-list class="d-flex pa-0 m-0">
              <v-list-item
                v-for="navbar in navbarData"
                @click="setActive(navbar.value)"
                :class="[
                  'navbar pa-0 ma-0 flex items-center justify-center w-[100px] h-[92px] 2xl:h-[101px] 2xl:w-[118px]',
                  active === navbar.value
                    ? '!bg-[rgb(229,241,237)] border-b-2 !border-b-[#72b49c]'
                    : 'hover:bg-[rgb(229,241,237)] border-b-[10px] hover:border-b-[#72b49c]',
                ]"
              >
                <NuxtLink
                  :to="navbar.route"
                  class="flex flex-col items-center text-black font-medium"
                  aria-current="page"
                >
                  <Icon :name="navbar.icon" class="lg:size-10" />
                  <p class="text-[14px] font-semibold pt-2">
                    {{ $t(`menu.${navbar.title}`) }}
                  </p>
                </NuxtLink>
              </v-list-item>
            </v-list>

            <dialogNotification v-model="showDialogNotification" />
            <dialogSetting v-model="showDialogSetting" />
          </v-container>
        </div>
      </div>
    </nav>
  </div>
</template>

<style scoped>
.navbar {
  border-bottom: 2px solid transparent;
}
.navbar:hover {
  border-bottom: 2px solid #72b49c;
}
.rounded-md{
  border-radius: none;
}
</style>
