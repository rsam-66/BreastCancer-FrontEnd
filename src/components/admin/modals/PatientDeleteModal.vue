<template>
  <BaseModal
    v-if="open"
    title="Breast Cancer Detection"
    subtitle="Hapus Data Pasien"
    @close="emit('close')"
  >
    <div class="stack">
      <button class="btn ghost" @click="load" :disabled="loading">
        {{ loading ? "Memuat..." : "Refresh List" }}
      </button>

      <div class="tableHead">
        <b>Nama</b>
        <b>No Identitas</b>
        <span></span>
      </div>

      <div v-if="patients.length" class="list">
        <div v-for="p in patients" :key="p.identityNo" class="row">
          <span>{{ p.name }}</span>
          <span>{{ p.identityNo }}</span>
          <button class="trash" @click="confirming = p">🗑</button>
        </div>
      </div>

      <p v-else class="hint">Belum ada data pasien.</p>

      <div v-if="confirming" class="confirm">
        <p>
          Yakin hapus <b>{{ confirming.name }}</b>?
        </p>
        <div class="actions">
          <button class="btn danger" @click="doDelete" :disabled="deleting">
            {{ deleting ? "Menghapus..." : "Hapus" }}
          </button>
          <button class="btn ghost" @click="confirming = null">
            Batal
          </button>
        </div>
      </div>

      <p v-if="error" class="error">{{ error }}</p>
    </div>
  </BaseModal>
</template>

<script setup>
import { ref, watch } from "vue";
import BaseModal from "../../common/BaseModal.vue";
import * as patientApi from "@/services/adminPatientApi";

const props = defineProps({ open: Boolean });
const emit = defineEmits(["close", "success"]);

const patients = ref([]);
const loading = ref(false);
const deleting = ref(false);
const confirming = ref(null);
const error = ref("");

async function load() {
  loading.value = true;
  error.value = "";
  try {
    patients.value = await patientApi.getPatients();
  } catch (e) {
    error.value = e?.message ?? "Gagal memuat data.";
  } finally {
    loading.value = false;
  }
}

async function doDelete() {
  deleting.value = true;
  try {
    await patientApi.deletePatientByIdentity(confirming.value.identityNo);
    confirming.value = null;
    await load();
    emit("success");
  } catch (e) {
    error.value = e?.message ?? "Gagal menghapus pasien.";
  } finally {
    deleting.value = false;
  }
}

watch(
  () => props.open,
  (open) => {
    if (open) {
      confirming.value = null;
      load();
    }
  }
);
</script>
