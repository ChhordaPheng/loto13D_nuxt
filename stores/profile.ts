import avatarData from "~/data/Avatar/Avatar";
import type { Avatar } from "~/Types/Navbar/Navbar";

const useAvatarStore = defineStore('avatar',{
    state: () => ({
        avatars: [] as Avatar[],
    }),
    actions: {
        loadAvatars(){
            this.avatars = avatarData;
        },
    },
});
export default useAvatarStore;