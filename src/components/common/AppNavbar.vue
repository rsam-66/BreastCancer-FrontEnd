<template>
  <nav class="nav">
    <div class="nav__inner">
      <!-- kiri: logo -->
      <div class="nav__left">
        <div class="logo" @click="$emit('go-home')">
          <span class="logo__mark">BC</span>
          <span class="logo__text">Breast Cancer</span>
        </div>
      </div>

      <!-- tengah: menu (template) -->
      <div class="nav__center">
        <a class="nav__link" href="#" @click.prevent="$emit('nav', 'about-intern')">About Magang</a>
        <a class="nav__link" href="#" @click.prevent="$emit('nav', 'about-bc')">About Breast Cancer</a>
        <a class="nav__link" href="#" @click.prevent="$emit('nav', 'resources')">Resources</a>
        <a class="nav__link" href="#" @click.prevent="$emit('nav', 'contact')">Contact</a>
      </div>

      <!-- kanan: profile -->
      <div class="nav__right">
        <button v-if="!auth.isLoggedIn" class="btn btn--ghost" @click="$emit('open-auth')">
          Profile
        </button>

        <div v-else class="profile">
          <span class="profile__name">{{ auth.user?.name ?? "User" }}</span>
          <span class="pill">{{ auth.role }}</span>
          <button class="btn btn--ghost" @click="$emit('logout')">Logout</button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from "../../stores/useAuthStore";
const auth = useAuthStore();
</script>

<style scoped>
.nav{ position: sticky; top:0; z-index:50; background:#fff; border-bottom:1px solid #eaeaea; }
.nav__inner{ max-width:1200px; margin:0 auto; padding:14px 18px; display:flex; align-items:center; justify-content:space-between; gap:16px;}
.logo{ display:flex; align-items:center; gap:10px; cursor:pointer; user-select:none;}
.logo__mark{ width:34px; height:34px; display:grid; place-items:center; border-radius:10px; background:#111; color:#fff; font-weight:700;}
.logo__text{ font-weight:700; }
.nav__center{ display:flex; gap:16px; flex-wrap:wrap; justify-content:center; }
.nav__link{ color:#222; text-decoration:none; padding:8px 10px; border-radius:10px; }
.nav__link:hover{ background:#f4f4f5; }
.profile{ display:flex; align-items:center; gap:10px; }
.profile__name{ color:#222; font-weight:600; }
.pill{ font-size:12px; padding:4px 10px; border-radius:999px; background:#f4f4f5; border:1px solid #eaeaea; text-transform:uppercase; }
.btn{ padding:8px 12px; border-radius:10px; border:1px solid #eaeaea; cursor:pointer; color: #111;}
.btn--ghost{ background:#eee; }
.btn--ghost:hover{ background:#f4f4f5; }
</style>
