<template>
  <div class="container">
    <header>
      <h1>Dashboard Medis (Vue + Konva + Chart.js)</h1>
      <button
        @click="store.loadDashboardData"
        :disabled="store.isLoading"
        class="btn"
      >
        {{ store.isLoading ? "Memuat..." : "Ambil Data Pasien" }}
      </button>
    </header>

    <main v-if="!store.isLoading && store.vitalsData.length" class="grid">
      <div class="card">
        <h2>Grafik Detak Jantung (Live)</h2>
        <Line :data="chartData" :options="chartOptions" />
      </div>

      <div class="card">
        <ImageAnnotator :imageUrl="store.currentImage" />
      </div>
    </main>

    <div v-else class="loading">
      <p>Klik tombol di atas untuk memuat data...</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useMedicalStore } from "../../stores/useMedicalStore";
import ImageAnnotator from "../../components/editor/ImageAnnotator.vue";
import { Line } from "vue-chartjs";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Setup Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);
const chartOptions = { responsive: true, maintainAspectRatio: false };

// Setup Store
const store = useMedicalStore();

// Data untuk Chart (Reactive)
const chartData = computed(() => ({
  labels: store.vitalsLabels,
  datasets: [
    {
      label: "Heart Rate (BPM)",
      backgroundColor: "#f87979",
      borderColor: "#f87979",
      data: store.vitalsData,
    },
  ],
}));
</script>

<style>
/* CSS Sederhana agar rapi */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: sans-serif;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.card {
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 8px;
  background: white;
  height: 500px;
}
.btn {
  padding: 10px 20px;
  background: #3498db;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 4px;
  font-size: 1rem;
}
.btn:hover {
  background: #2980b9;
}
.loading {
  text-align: center;
  margin-top: 50px;
  color: #666;
}
</style>
