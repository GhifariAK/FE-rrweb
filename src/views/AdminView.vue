<script setup>
import { ref, onMounted } from 'vue'
import { logService } from '../services/api'

// Wadah untuk menampung data dari database
const sessionsList = ref([])

// State khusus untuk popup
const showDeleteModal = ref(false)
const sessionToDelete = ref(null)

onMounted(async () => {
  try {
    // Saat halaman dibuka, otomatis tarik data dari Golang
    sessionsList.value = await logService.getSessions()
  } catch (error) {
    console.error("Gagal load tabel:", error)
  }
})

// Fungsi helper untuk mengubah format waktu database yang kaku menjadi mudah dibaca
const formatTime = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  return new Date(dateString).toLocaleDateString('id-ID', options);
}

// 1. Fungsi saat tombol "Hapus" di tabel diklik (Membuka Popup)
const openDeleteModal = (id) => {
  sessionToDelete.value = id
  showDeleteModal.value = true
}

// 2. Fungsi saat tombol "Batal" di popup diklik (Menutup Popup)
const cancelDelete = () => {
  showDeleteModal.value = false
  sessionToDelete.value = null
}

// 3. Fungsi saat tombol "Ya, Hapus" di popup diklik (Eksekusi ke Backend)
const confirmDelete = async () => {
  if (!sessionToDelete.value) return

  try {
    await logService.deleteSession(sessionToDelete.value)
    // Hapus data dari layar
    sessionsList.value = sessionsList.value.filter(session => session.id !== sessionToDelete.value)
    // Tutup popup setelah sukses
    cancelDelete()
  } catch (error) {
    console.error("Gagal hapus data:", error)
    alert("Terjadi kesalahan saat menghapus data.")
    cancelDelete()
  }
}
</script>

<template>
  <main class="admin-content">
    <div class="dashboard-card">
      <div class="header">
        <h2>List record Sesi User</h2>
        <p>Daftar aktivitas pengguna yang terekam oleh sistem rrweb.</p>
      </div>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID Sesi</th>
              <th>Waktu record</th>
              <th>Status Data</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            <tr v-if="sessionsList.length === 0">
              <td colspan="4" style="text-align: center; padding: 30px; color: #94a3b8;">
                Belum ada rekaman data di database.
              </td>
            </tr>

            <tr v-for="session in sessionsList" :key="session.id">
              <td style="font-family: monospace;">#SESSION-{{ session.id }}</td>
              <td>{{ formatTime(session.created_at) }}</td>
              <td><span class="badge success">Terekam</span></td>
              <td>
                <div class="action-buttons">
                  <router-link :to="`/replay?id=${session.id}`" target="_blank" class="btn-play">
                    ▶ Putar Video
                  </router-link>
                  
                  <button @click="openDeleteModal(session.id)" class="btn-delete">
                    🗑️ Hapus
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="showDeleteModal" class="modal-overlay">
      <div class="modal-card">
        <div class="modal-icon">⚠️</div>
        <h3>Delete Confirmation</h3>
        <p>Apakah kamu yakin ingin menghapus <strong>#SESSION-{{ sessionToDelete }}</strong>?</p>
        
        <div class="modal-actions">
          <button @click="cancelDelete" class="btn-cancel">Batal</button>
          <button @click="confirmDelete" class="btn-confirm-delete">Ya, Hapus</button>
        </div>
      </div>
    </div>

  </main>
</template>

<style scoped>
.dashboard-card{
  padding: 40px;
  border: 3px solid rgba(0, 0, 0, 0.308);
  border-radius: 20px;
}
.admin-content {
  background: linear-gradient(135deg, #020024 0%, #1b1bd2 50%, #6d28d9 100%);
  min-height: calc(100vh - 65px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
}

/* Desain Kontainer */
.video-container {
  background-color: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  box-shadow: 0 25px 50px rgba(0,0,0,0.5);
  width: 100%;
  max-width: 1000px;
  padding: 30px;
}

/* Header */
.header h2 {
  color: #f1f5f9;
  margin-bottom: 8px;
}

.header p {
  color: #94a3b8;
  margin-bottom: 25px;
  font-size: 0.95rem;
}

.table-responsive {
  width: 100%;
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  color: #e2e8f0;
}

.data-table th, .data-table td {
  padding: 16px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.data-table th {
  background-color: rgba(0, 0, 0, 0.2);
  font-weight: 600;
  color: #cbd5e1;
}

.data-table tbody tr:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.badge.success {
  background-color: rgba(34, 197, 94, 0.2);
  color: #4ade80;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.btn-play {
  display: inline-block;
  background-color: #3b82f6;
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: bold;
  font-size: 0.9rem;
  transition: 0.2s;
}

.btn-play:hover {
  background-color: #2563eb;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
}

/* Susunan tombol aksi */
.action-buttons {
  display: flex;
  gap: 10px;
  align-items: center;
}

/* Desain Tombol Delete */
.btn-delete {
  background-color: transparent;
  color: #f87171;
  border: 1px solid #ef4444;
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: bold;
  font-size: 0.9rem;
  cursor: pointer;
  transition: 0.2s;
}

/* Efek menyala saat disorot mouse */
.btn-delete:hover {
  background-color: #ef4444;
  color: white;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
}

/* --- DESAIN MODAL POPUP --- */

/* Latar belakang gelap di belakang popup */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000; /* Memastikan popup berada di lapisan paling atas */
}

/* Kotak utama popup */
.modal-card {
  background-color: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 30px;
  width: 90%;
  max-width: 400px;
  text-align: center;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
  animation: modalFadeIn 0.3s ease;
}

@keyframes modalFadeIn {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}

.modal-icon {
  font-size: 3rem;
  margin-bottom: 15px;
}

.modal-card h3 {
  color: #f1f5f9;
  margin-top: 0;
  margin-bottom: 10px;
}

.modal-card p {
  color: #94a3b8;
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 25px;
}

.modal-card strong {
  color: #f87171;
}

/* Kumpulan tombol di dalam popup */
.modal-actions {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.btn-cancel {
  background-color: transparent;
  color: #cbd5e1;
  border: 1px solid #475569;
  padding: 10px 20px;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;
}

.btn-cancel:hover {
  background-color: #334155;
}

.btn-confirm-delete {
  background-color: #ef4444;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;
  box-shadow: 0 4px 10px rgba(239, 68, 68, 0.3);
}

.btn-confirm-delete:hover {
  background-color: #dc2626;
  box-shadow: 0 6px 15px rgba(239, 68, 68, 0.5);
}
</style>