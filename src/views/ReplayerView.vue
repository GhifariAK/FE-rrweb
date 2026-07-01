<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { logService } from '../services/api'

import rrwebPlayer from 'rrweb-player'
import 'rrweb-player/dist/style.css'

const route = useRoute()

const playerContainer = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')
let playerInstance = null

// Logic Menghitung ukuran proporsional 16:9 (Responsive)
const getResponsiveSize = () => {
  const maxWidth = 1024;
  const padding = 40;
  let w = Math.min(window.innerWidth - padding, maxWidth);
  return { width: w, height: w * (9 / 16) };
}

const handleResize = () => {
  if (playerInstance) {
    const newSize = getResponsiveSize();
    playerInstance.$set({ width: newSize.width, height: newSize.height });
  }
}

onMounted(async () => {
  try {

    // 1. Baca ID dari URL
    const sessionId = route.query.id;
    
    // 2. Jika ada orang iseng buka /replay tanpa ID, hentikan
    if (!sessionId) {
      errorMessage.value = "ID Sesi tidak ditemukan. Silakan buka dari Dashboard Admin.";
      isLoading.value = false;
      return;
    }

    // Ambil data dari BE by id
    const events = await logService.getLogById(sessionId);

    if (!events || events.length < 2) {
      errorMessage.value = "Data rekaman kosong atau kurang dari 2 event.";
      isLoading.value = false;
      return;
    }

    const size = getResponsiveSize();

    // memaksa Vue melepaskan event dari sistem Proxy-nya
    const rawEvents = JSON.parse(JSON.stringify(events));

    // Matikan loading agar div playerContainer muncul di DOM
    isLoading.value = false;
    await nextTick();

    // Pencegahan jika import rrweb-player mengembalikan objek nested
    const Player = rrwebPlayer.default || rrwebPlayer;

    // Render mesin player secara lokal dari node_modules
    playerInstance = new Player({
      target: playerContainer.value, 
      props: {
        events: rawEvents,
        autoPlay: true,
        showController: true,
        skipInactive: true,
        width: size.width,
        height: size.height,
      }
    });

    window.addEventListener('resize', handleResize);
  } catch (error) {
    console.error("Gagal inisialisasi player:", error);
    errorMessage.value = "Terjadi crash pada mesin pemutar video.";
    isLoading.value = false;
  }
})

// Membersihkan event listener saat keluar halaman (Mencegah Memory Leak)
onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
})
</script>

<template>
  <main class="replayer-screen">
    <div v-if="isLoading" class="status-box loading">
      ⏳ Menarik data...
    </div>

    <div v-else-if="errorMessage" class="status-box error">
      ❌ {{ errorMessage }}
    </div>

    <div v-show="!isLoading && !errorMessage" ref="playerContainer" class="player-box"></div>
  </main>
</template>

<style scoped>
.replayer-screen {
    margin: 0;
    padding: 0px;
    background-color: #0f172a; 
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    font-family: sans-serif;
    overflow: hidden;
}

.status-box {
    padding: 20px 40px;
    border-radius: 8px;
    font-size: 1.2rem;
    font-weight: bold;
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    color: white;
}
.loading {
    background-color: #3b82f6;
}
.error {
    background-color: #ef4444;
}

.player-box {
    box-shadow: 0 25px 50px rgba(0,0,0,0.8);
    border-radius: 8px;
    overflow: hidden;
    background-color: #1e293b;
    border: 3px solid rgba(255, 255, 255, 0.2);
    transition: all 0.1s ease;
}
</style>

<style>
.rrweb-player {
    background: #0f172a !important; 
    border: none !important;
}
.replayer-wrapper {
    background: transparent !important;
}

/* Kustomisasi UI rrweb */
.rr-controller {
    background: #1e293b !important;
}
.rr-controller * {
    color: #cbd5e1 !important;
}
.rr-controller svg, .rr-controller path {
    fill: #cbd5e1 !important;
    color: #cbd5e1 !important;
}
.rr-player-speed-active, .rr-controller .active {
    background-color: #3b82f6 !important;
    color: white !important;
}
</style>