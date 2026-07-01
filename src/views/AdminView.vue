<script setup>
 // Nanti logic bisa ditaruh sdisini untuk list video
 // Saat ini data masih bersifat hardcoded (statis) untuk keperluan layouting tabel UI.
 // Nantinya bisa menggunakan fungsi onMounted() untuk melakukan fetch(GET) data list dari backend Golang.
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
            <tr>
              <td>#SESSION-001</td>
              <td>Baru Saja</td>
              <td><span class="badge success">Success</span></td>
              <td>
                <!-- PIndah ke replay.html -->
                <a href="/replay" target="_blank" class="btn-play">▶ Putar Video</a>
              </td>
            </tr>
          </tbody>
        </table>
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
</style>