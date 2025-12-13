<template>
  <BaseModal
    v-if="open"
    title="Breast Cancer Detection"
    subtitle="Update Data Pasien"
    @close="emit('close')"
  >
    <div class="stack">
      <!-- Cari -->
      <div class="searchRow">
        <input
          v-model="identitySearch"
          placeholder="Masukkan No Identitas"
        />
        <button class="btn" @click="findPatient" :disabled="loadingFind">
          {{ loadingFind ? "Mencari..." : "Cari" }}
        </button>
      </div>

      <!-- Form -->
      <form v-if="found" class="grid" @submit.prevent="submit">
        <label>Nama</label>
        <input v-model="form.name" required />

        <label>No Identitas</label>
        <input v-model="form.identityNo" disabled />

        <label>Tanggal Lahir</label>
        <input v-model="form.birthDate" type="date" />

        <label>Domisili</label>
        <input v-model="form.address" />

        <label>No Telp</label>
        <input v-model="form.phone" />

        <label>Ganti Foto</label>
        <input type="file" accept="image/*" @change="onFile" />

        <div class="actions">
          <button class="btn" type="submit" :disabled="loadingSave">
            {{ loadingSave ? "Menyimpan..." : "Simpan Perubahan" }}
          </button>
          <button class="btn ghost" type="button" @click="reset">
            Reset
          </button>
        </div>
      </form>

      <p v-else class="hint">
        Masukkan No Identitas lalu klik <b>Cari</b>
      </p>

      <p v-if="error" class="error">{{ error }}</p>
    </div>
  </BaseModal>
</template>

<script setup>
import { reactive, ref } from "vue";
import BaseModal from "../../common/BaseModal.vue";
import * as patientApi from "@/services/adminPatientApi";

defineProps({ open: Boolean });
const emit = defineEmits(["close", "success"]);

const identitySearch = ref("");
const found = ref(false);
const loadingFind = ref(false);
const loadingSave = ref(false);
const error = ref("");

const form = reactive({
  name: "",
  identityNo: "",
  birthDate: "",
  address: "",
  phone: "",
  photoFile: null,
});

function onFile(e) {
  form.photoFile = e.target.files?.[0] ?? null;
}

function reset() {
  found.value = false;
  error.value = "";
  Object.assign(form, {
    name: "",
    identityNo: "",
    birthDate: "",
    address: "",
    phone: "",
    photoFile: null,
  });
}

async function findPatient() {
  if (!identitySearch.value) {
    error.value = "No Identitas wajib diisi.";
    return;
  }

  loadingFind.value = true;
  error.value = "";

  try {
    const p = await patientApi.getPatientByIdentity(identitySearch.value);

    if (!p) {
      found.value = false;
      error.value = "Pasien tidak ditemukan.";
      return;
    }

    found.value = true;
    Object.assign(form, p, { photoFile: null });
  } catch (e) {
    error.value = e?.message ?? "Gagal mencari pasien.";
  } finally {
    loadingFind.value = false;
  }
}

async function submit() {
  loadingSave.value = true;
  error.value = "";

  try {
    await patientApi.updatePatientByIdentity(form.identityNo, { ...form });
    emit("success");
  } catch (e) {
    error.value = e?.message ?? "Gagal update pasien.";
  } finally {
    loadingSave.value = false;
  }
}
</script>
