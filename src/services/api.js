// src/services/api.js

// Mengambil URL dari file .env
const API_URL = import.meta.env.VITE_API_URL;

export const logService = {
  // Fungsi untuk mengambil data rekaman
  async getLogs() {
    const response = await fetch(`${API_URL}/logs`);
    if (!response.ok) throw new Error('Gagal menarik data');
    return await response.json();
  },

  // Fungsi untuk mengirim data rekaman baru
  async saveLogs(events) {
    const response = await fetch(`${API_URL}/logs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ events: events })
    });
    if (!response.ok) throw new Error('Gagal menyimpan data');
    return response;
  }
};