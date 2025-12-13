import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    role: null,           // null | "admin" | "user"
    isLoggedIn: false,
    user: null,           // boleh simpen profile ringkas
  }),
  actions: {
    setRole(role) {
      this.role = role; // "admin" / "user"
    },
    loginSuccess(userObj) {
      this.isLoggedIn = true;
      this.user = userObj ?? { name: "User" };
    },
    logout() {
      this.isLoggedIn = false;
      this.role = null;
      this.user = null;
    },
  },
});
