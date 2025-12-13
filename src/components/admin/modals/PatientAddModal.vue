<template>
  <BaseModal
    v-if="open"
    title="Breast Cancer Detection"
    subtitle="Masukkan Data Pasien"
    @close="emit('close')"
  >
    <form class="grid" @submit.prevent="submit">
      <label>Nama</label>
      <input v-model="form.name" required />

      <label>No Identitas</label>
      <input v-model="form.identityNo" required />

      <label>Tanggal Lahir</label>
      <input v-model="form.birthDate" type="date" required />

      <label>Domisili</label>
      <input v-model="form.address" />

      <label>No Telp</label>
      <input v-model="form.phone" />

      <label>Foto</label>
      <input type="file" accept="image/*" @change="onFile" />

      <div class="actions">
        <button class="btn" type="submit" :disabled="loading">
          {{ loading ? "Memproses..." : "Tambah" }}
        </button>
        <button class="btn ghost" type="button" @click="emit('close')">
          Batal
        </button>
      </div>

      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </BaseModal>
</template>

<script setup>
import { reactive, ref } from "vue";
import BaseModal from "../../common/BaseModal.vue";
import * as patientApi from "@/services/adminPatientApi";

defineProps({ open: Boolean });
const emit = defineEmits(["close", "success"]);

const loading = ref(false);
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

async function submit() {
  loading.value = true;
  error.value = "";

  try {
    await patientApi.createPatient({ ...form });

    // reset
    Object.assign(form, {
      name: "",
      identityNo: "",
      birthDate: "",
      address: "",
      phone: "",
      photoFile: null,
    });

    emit("success");
  } catch (e) {
    error.value = e?.message ?? "Gagal menambah pasien.";
  } finally {
    loading.value = false;
  }
}
</script>
