// src/services/api.js

// Mengambil URL dari file .env
const API_URL = import.meta.env.VITE_API_URL;

export const logService = {
  // Fungsi untuk mengirim data rekaman baru
  async saveLogs(events) {
    const response = await fetch(`${API_URL}/logs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ events: events })
    });
    if (!response.ok) throw new Error('Gagal menyimpan data');
    return response;
  },

  // mengambil daftar sesi untuk Dasbor Admin
  async getSessions() {
    // Ingat, VITE_API_URL bernilai http://127.0.0.1:8080/api
    const response = await fetch(`${API_URL}/sessions`);
    if (!response.ok) throw new Error('Gagal menarik list sesi');
    return await response.json();
  },

  // Mengambil JSON rekaman berdasarkan ID spesifik
  async getLogById(id) {
    const response = await fetch(`${API_URL}/sessions/${id}`);
    if (!response.ok) throw new Error('Gagal menarik data video');
    return await response.json();
  },

  // Menghapus sesi berdasarkan ID
  async deleteSession(id) {
    const response = await fetch(`${API_URL}/sessions/${id}`, {
      method: 'DELETE', // Menggunakan metode HTTP DELETE
    });
    if (!response.ok) throw new Error('Gagal menghapus data');
    return await response.json();
  }
};