<template>
  <div class="page">
    <section class="hero">
      <h1>Halo, {{ displayName }}!</h1>
      <h2>Breast Cancer Validation</h2>
      <p>Lakukan validasi kanker payudara di sini (template).</p>
    </section>

    <section class="actions">
      <button class="tile" @click="open('add')">Tambah Data Pasien</button>
      <button class="tile" @click="open('update')">Update Data Pasien</button>
      <button class="tile" @click="open('delete')">Hapus Data Pasien</button>
    </section>

    <!-- MODALS -->
    <PatientAddModal
      :open="activeModal==='add'"
      @close="close"
      @success="onSuccess"
    />

    <PatientUpdateModal
      :open="activeModal==='update'"
      @close="close"
      @success="onSuccess"
    />

    <PatientDeleteModal
      :open="activeModal==='delete'"
      @close="close"
      @success="onSuccess"
    />
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useAuthStore } from "../../stores/useAuthStore";

import PatientAddModal from "../../components/admin/modals/PatientAddModal.vue";
import PatientUpdateModal from "../../components/admin/modals/PatientUpdateModal.vue";
import PatientDeleteModal from "../../components/admin/modals/PatientDeleteModal.vue";

const auth = useAuthStore();
const activeModal = ref(null); // null | 'add' | 'update' | 'delete'

const displayName = computed(() => auth.user?.name ?? "Admin");

function open(type) {
  activeModal.value = type;
}
function close() {
  activeModal.value = null;
}
function onSuccess() {
  // placeholder kalau mau refresh data global dsb
  close();
}
</script>

<style scoped>
.page { max-width: 1200px; margin: 0 auto; padding: 18px; }
.hero { padding: 18px; border: 1px solid #ddd; border-radius: 12px; background: #f7fbff; }
.hero h1 { margin: 0; font-size: 44px; }
.hero h2 { margin: 8px 0 0; font-size: 28px; }
.actions { margin-top: 16px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.tile { min-height: 140px; border-radius: 12px; border: 1px solid #ddd; background: #fff; font-size: 18px; font-weight: 700; cursor: pointer; }
.tile:hover { background: #f4f4f5; }
@media (max-width: 900px){ .actions{ grid-template-columns: 1fr; } .hero h1{ font-size: 32px; } }
</style>
