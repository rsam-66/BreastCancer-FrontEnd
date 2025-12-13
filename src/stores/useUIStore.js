import { defineStore } from "pinia";

export const useUiStore = defineStore("ui", {
  state: () => ({
    authOpen: false,
    authMode: "role", // "role" | "login" | "register"
  }),
  actions: {
    openAuth(mode = "role") {
      this.authOpen = true;
      this.authMode = mode;
    },
    closeAuth() {
      this.authOpen = false;
      this.authMode = "role";
    },
    setAuthMode(mode) {
      this.authMode = mode;
    },
  },
});
