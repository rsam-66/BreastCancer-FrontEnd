<template>
  <div v-if="ui.authOpen" class="overlay" @click.self="ui.closeAuth()">
    <div class="modal">
      <div class="modal__header">
        <h2 class="modal__title">
          <span v-if="ui.authMode === 'role'">Login sebagai apa?</span>
          <span v-else-if="ui.authMode === 'login'">Login</span>
          <span v-else>Register</span>
        </h2>
        <button class="x" @click="ui.closeAuth()">✕</button>
      </div>

      <!-- Step 1: pilih role -->
      <div v-if="ui.authMode === 'role'" class="stack">
        <button class="choice" @click="chooseRole('admin')">
          <div class="choice__title">Admin</div>
          <div class="choice__desc">Kelola data pasien, update, delete</div>
        </button>

        <button class="choice" @click="chooseRole('user')">
          <div class="choice__title">User / Researcher</div>
          <div class="choice__desc">Dashboard visualisasi & annotasi</div>
        </button>
      </div>

      <!-- Step 2: login -->
      <form
        v-else-if="ui.authMode === 'login'"
        class="stack"
        @submit.prevent="doLogin"
      >
        <div class="row">
          <label>Email</label>
          <input
            v-model="email"
            type="email"
            required
            placeholder="you@mail.com"
          />
        </div>
        <div class="row">
          <label>Password</label>
          <input
            v-model="password"
            type="password"
            required
            placeholder="••••••••"
          />
        </div>

        <div class="actions">
          <button class="btn" type="submit">Login</button>
          <button
            class="btn btn--ghost"
            type="button"
            @click="ui.setAuthMode('register')"
          >
            Register
          </button>
          <button
            class="btn btn--ghost"
            type="button"
            @click="ui.setAuthMode('role')"
          >
            Ganti Role
          </button>
        </div>
      </form>

      <!-- Step 3: register -->
      <form v-else class="stack" @submit.prevent="doRegister">
        <div class="row">
          <label>Nama</label>
          <input v-model="name" required placeholder="Nama lengkap" />
        </div>
        <div class="row">
          <label>Email</label>
          <input
            v-model="email"
            type="email"
            required
            placeholder="you@mail.com"
          />
        </div>
        <div class="row">
          <label>Password</label>
          <input
            v-model="password"
            type="password"
            required
            placeholder="••••••••"
          />
        </div>

        <div class="actions">
          <button class="btn" type="submit">Buat Akun</button>
          <button
            class="btn btn--ghost"
            type="button"
            @click="ui.setAuthMode('login')"
          >
            Sudah punya akun?
          </button>
          <button
            class="btn btn--ghost"
            type="button"
            @click="ui.setAuthMode('role')"
          >
            Ganti Role
          </button>
        </div>
      </form>

      <p class="hint">
        Role saat ini: <b>{{ auth.role ?? "-" }}</b>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useUiStore } from "../../stores/useUiStore";
import { useAuthStore } from "../../stores/useAuthStore";

const ui = useUiStore();
const auth = useAuthStore();

const name = ref("");
const email = ref("");
const password = ref("");

function chooseRole(role) {
  auth.setRole(role);
  email.value = "";
  password.value = "";
  ui.setAuthMode("login");
}

function doLogin() {
  // nanti ganti ke call API beneran (services)
  if (!auth.role) auth.setRole("user");
  auth.loginSuccess({ name: auth.role === "admin" ? "Admin" : "Researcher" });
  ui.closeAuth();
}

function doRegister() {
  // nanti ganti ke call API beneran
  if (!auth.role) auth.setRole("user");
  auth.loginSuccess({ name: name.value || "User" });
  ui.closeAuth();
}
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.35);
}
.modal {
  width: min(520px, 92vw);
  background: #fff;
  border: 1px solid #eaeaea;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
}
.modal__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.modal__title {
  margin: 0;
  font-size: 18px;
}
.x {
  border: 1px solid #eaeaea;
  background: #fff;
  border-radius: 10px;
  padding: 6px 10px;
  cursor: pointer;
}
.stack {
  display: grid;
  gap: 12px;
}
.choice {
  text-align: left;
  border: 1px solid #eaeaea;
  background: #fff;
  border-radius: 14px;
  padding: 12px;
  cursor: pointer;
}
.choice:hover {
  background: #f4f4f5;
}
.choice__title {
  font-weight: 700;
  color: #111;
}
.choice__desc {
  color: #666;
  font-size: 13px;
  margin-top: 4px;
}
.row {
  display: grid;
  gap: 6px;
}
label {
  font-size: 13px;
  color: #444;
}
input {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #eaeaea;
  outline: none;
}
input:focus {
  border-color: #c7c7c7;
}
.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 4px;
}
.btn {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #eaeaea;
  background: #111;
  color: #fff;
  cursor: pointer;
}
.btn--ghost {
  background: #fff;
  color: #111;
}
.btn:hover {
  opacity: 0.92;
}
.hint {
  margin: 10px 0 0;
  color: #666;
  font-size: 13px;
}
</style>
