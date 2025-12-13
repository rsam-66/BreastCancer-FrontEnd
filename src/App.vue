<template>
  <div>
    <AppNavbar
      @open-auth="ui.openAuth('role')"
      @logout="auth.logout()"
      @nav="handleNav"
      @go-home="goHome"
    />

    <!-- konten utama -->
    <div :class="['page', { 'page--blur': ui.authOpen }]">
      <PublicDashboard v-if="!auth.isLoggedIn" />

      <AdminDashboard v-else-if="auth.role === 'admin'" />

      <ResearcherDashboard v-else />
    </div>

    <AppFooter @contact="onContact" />

    <!-- overlay login/register -->
    <AuthOverlay />
  </div>
</template>

<script setup>
import { useAuthStore } from "./stores/useAuthStore";
import { useUiStore } from "./stores/useUiStore";

import AppNavbar from "./components/common/AppNavbar.vue";
import AppFooter from "./components/common/AppFooter.vue";
import AuthOverlay from "./components/auth/AuthOverlay.vue";

import PublicDashboard from "./views/PublicDashboard.vue";
import AdminDashboard from "./views/admin/AdminDashboard.vue";
import ResearcherDashboard from "./views/researcher/ResearcherDashboard.vue";

const auth = useAuthStore();
const ui = useUiStore();

function onNav(key) {
  // ini placeholder: nanti kamu mau scroll ke section / ganti konten, terserah kamu
  console.log("nav to:", key);
}

function onContact() {
  console.log("contact clicked");
}

function goHome() {
  // kalau belum login, “home” = public dashboard
  // kalau sudah login, “home” = dashboard role masing-masing
}

function handleNav(key) {
  if (key === "contact") {
    const el = document.getElementById("footer");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }
}
</script>

<style scoped>
.page {
  min-height: calc(100vh - 64px - 60px);
  background: #fafafa;
}
.page--blur {
  filter: blur(6px);
}
</style>
