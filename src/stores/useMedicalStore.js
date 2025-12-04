import { defineStore } from 'pinia';
import patientService from '../services/patientService';

export const useMedicalStore = defineStore('medical', {
  state: () => ({
    vitalsData: [],
    vitalsLabels: [],
    currentImage: null,
    isLoading: false
  }),
  actions: {
    async loadDashboardData() {
      this.isLoading = true;
      // Ambil data grafik
      const data = await patientService.getPatientVitals();
      this.vitalsData = data.values;
      this.vitalsLabels = data.labels;

      // Ambil gambar
      this.currentImage = await patientService.getMedicalImage();
      this.isLoading = false;
    }
  }
});