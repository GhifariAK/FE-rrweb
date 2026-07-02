/**
 * SERVIS ANALITIK RUDDERSTACK
 * file ini mengurus seluruh inisialisasi dan pengiriman data analitik ke RudderStack.
 * Menggunakan teknik Dynamic Loading untuk memastikan tidak mengganggu performa rendering Vue.
 */
import { RudderAnalytics } from '@rudderstack/analytics-js';

// Flag untuk mengaktifkan mode simulasi jika belum ada Write Key asli dari dashboard RudderStack
const IS_SIMULATION_MODE = false; 

const rudderanalytics = new RudderAnalytics();

export const analyticsService = {
  // 1. Inisialisasi (Dipanggil sekali saat aplikasi pertama kali menyala)
  async init() {
    if (IS_SIMULATION_MODE) {
      console.log('🚀 [RudderStack Simulation]: service berhasil dinyalakan (Mode Simulasi).');
      return;
    }

    try {
      // Menginisialisasi RudderStack dengan Write Key dan URL Data Plane dari dashboard
      // rudderanalytics.load("YOUR_WRITE_KEY_DI_SINI", "YOUR_DATA_PLANE_URL_DI_SINI");
      rudderanalytics.load("3FvkuH2mA2hgZ9H1jocDr9IG6mm","https://binusghifgzepz.dataplane.rudderstack.com");

      // Mencatat bahwa ada user yang sedang membuka halaman (Page View)
      rudderanalytics.page();
      console.log('✅ [RudderStack]: SDK Berhasil terhubung ke Data Plane.');
    } catch (error) {
      console.error('❌ [RudderStack Error]: Gagal inisialisasi:', error);
    }
  },

  // 2. PELACAKAN EVENT (Untuk mencatat aktivitas klik tombol, dll)
  track(eventName, properties = {}) {
    // Menambahkan timestamp otomatis pada setiap event yang dikirim
    const payload = {
      ...properties,
      tracked_at: new Date().toISOString(),
    };

    if (IS_SIMULATION_MODE) {
      // Jika mode simulasi aktif, cetak data analitik di konsol browser dengan warna ungu khas RudderStack
      console.log(`%c📊 [RudderStack Track]: ${eventName}`, 'color: #8b5cf6; font-weight: bold;', payload);
      return;
    }

    // Jika mode produksi aktif, kirim langsung ke server RudderStack
    rudderanalytics.track(eventName, payload);
  }
};