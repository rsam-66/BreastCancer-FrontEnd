// src/services/patientService.js
import axios from 'axios';

// URL: Mengambil data suhu per jam (hourly temperature)
const API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=-6.2088&longitude=106.8456&hourly=temperature_2m&timezone=auto&forecast_days=1';

export default {
  async getPatientVitals() {
    try {
      const response = await axios.get(API_URL);
      
      // Data dari Open-Meteo ada di response.data.hourly
      const rawData = response.data.hourly;

      // Kita ambil 12 jam pertama saja agar grafik tidak terlalu padat
      const limit = 12;
      
      // 1. Ambil data Suhu (Anggap ini Detak Jantung)
      // Kita kalikan 2.5 agar angkanya terlihat seperti detak jantung (sekitar 70-90an), 
      // karena suhu biasanya cuma 30 derajat.
      const values = rawData.temperature_2m.slice(0, limit).map(temp => Math.floor(temp * 2.5));
      
      // 2. Ambil data Waktu
      const labels = rawData.time.slice(0, limit).map(t => {
        const date = new Date(t);
        return `${date.getHours()}:00`; // Format jam "10:00"
      });

      return { values, labels };

    } catch (error) {
      console.error("Gagal ambil data API:", error);
      // Fallback data jika internet mati
      return { values: [70, 72, 75, 73, 70], labels: ['10:00', '11:00', '12:00', '13:00', '14:00'] };
    }
  },

  async getMedicalImage() {
    // Tetap gunakan link Wikimedia ini karena stabil, terbuka, dan relevan (X-Ray)
    return "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Normal_posteroanterior_%28PA%29_chest_radiograph_%28X-ray%29.jpg/600px-Normal_posteroanterior_%28PA%29_chest_radiograph_%28X-ray%29.jpg";
  }
};