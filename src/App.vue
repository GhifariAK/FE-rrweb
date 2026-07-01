<template>
  <div class="app-layout">
    <nav class="top-nav">
      <div class="nav-brand">© Demo rrweb</div>
      <div class="nav-links">
        <router-link to="/" class="nav-item">Simulasi User</router-link>
        <router-link to="/admin" class="nav-item">Dashboard Admin</router-link>
      </div>
    </nav>
    <router-view></router-view>
  </div>
</template>
<style scoped>

.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.nav-brand {
  font-size: 1.2rem;
  font-weight: bold;
  color: #fff;
  letter-spacing: 1px;
}

.nav-links {
  display: flex;
  gap: 15px;
}

.nav-item {
  color: #cbd5e1;
  text-decoration: none;
  font-weight: 600;
  padding: 10px 20px;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.nav-item:hover {
  background-color: #334155;
  color: white;
}

/* Warna saat menu sedang dipilih */
.router-link-active {
  background-color: #3b82f6; /* Biru utama */
  color: white;
  box-shadow: 0 4px 10px rgba(59, 130, 246, 0.4);
}

.top-nav {
  /* Efek Kaca (Glassmorphism) */
  background-color: rgba(30, 41, 59, 0.5); /* Warna dasar semi transparan */
  backdrop-filter: blur(12px); /* Efek blur ala Apple/Windows 11 */
  -webkit-backdrop-filter: blur(12px);
  
  border-bottom: 1px solid rgba(255, 255, 255, 0.1); /* Garis bawah tipis bercahaya */
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 40px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.2);
  
  /* Membuat navbar menempel di atas (sticky) */
  position: sticky;
  top: 0;
  z-index: 100;
}
</style>