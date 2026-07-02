<script setup>
import { ref } from 'vue'
import * as rrweb from 'rrweb'
import { useRouter } from 'vue-router'
import { logService } from '../services/api'

// rudderstack
import { analyticsService } from '../services/rudderstack'

const router = useRouter()

const isRecording = ref(false)

// Array untuk menyimpan event rrweb
let events = []

let stopFn = null

// Data form dummy untuk melacak aksi submit
const namaLengkap = ref('')
const password = ref('')

// Tombol 1: Mulai Rekam
const startRecord = () => {
  events = [] // Reset array setiap memulai record
  isRecording.value = true
  
  // Mulai rekam dengan rrweb (memantau perubahan DOM)
  stopFn = rrweb.record({
    emit(event) { // Terpanggil otomatis setiap kali ada pergerakan
      events.push(event) // Memasukan data kedalam array
    }
  })

  // Catatn event ke RudderStack
  analyticsService.track('Record_Started', {
    page_source: 'User_Registration_Page'
  })
}

// Tombol Form Submit Dummy
const submitFormDummy = () => {
  // Validasi agar form tidak kosong
  if (!namaLengkap.value || !password.value) return alert('Pastikan telah mengisi nama dan password terlebih dulu!')

  // Catat event ke ruddderstack bahwa user berhasil submit form di session recording
  analyticsService.track('Form_Submitted', {
    input_fields_filled: ['nama_lengkap', 'password_masked']
  })

  alert('Data form dummy berhasil disubmit (Terekam oleh sistem)!')
}

// Tombol 2: Stop record, dan Kirim ke Backend
const stopAndReplay = async () => {
  if (!isRecording.value) return
  
  // Matikan rrweb
  if (stopFn) stopFn()
  isRecording.value = false

  // keperluan debugging
  console.log("JUMLAH EVENT TEREKAM:", events.length)
  console.log("ISI JSON REKAMAN:", events)


  if (events.length < 2) {
    alert('Data terlalu sedikit! Lakukan lebih banyak event sebelum melakukan Stop Record.')
    return
  }

  try {
    // Tembak data ke backend Golang
    await logService.saveLogs(events)

    // Catat event ke RudderStack bahwa user berhasil menyelesaikan seluruh proses record dan mengirim data ke backend
    analyticsService.track('Record_Saved', {
      total_rrweb_events: events.length,
      status: 'success'
    })
    
  } catch (error) {
    console.error('Gagal kirim log:', error)
    alert('Backend error! Pastikan server port 8080 menyala.')
  }
}
</script>

<template>
  <main class="main-content">
    
    <div class="controls">
      <button @click="startRecord" :class="['btn', isRecording ? 'btn-recording' : 'btn-start']" :disabled="isRecording">
        {{ isRecording ? '🔴 Recording...' : '▶ Click to Start Record' }}
      </button>

      <button @click="stopAndReplay" class="btn btn-stop" :disabled="!isRecording">
        ⏹ Stop
      </button>
    </div>

    <div class="form-wrapper">
      <form @submit.prevent="submitFormDummy" class="form-card">
        <h2>Form Pendaftaran Dummy</h2>
        <p class="subtitle">Silakan isi data ini saat recording</p>

        <div class="input-group">
          <label>Nama Lengkap</label>
          <input v-model="namaLengkap" type="text" placeholder="Masukkan nama..." />
        </div>

        <div class="input-group">
          <label>Password (Otomatis Disensor)</label>
          <input v-model="password"type="password" placeholder="Password..." />
        </div>

        <button type="submit" class="btn-submit">Submit Form</button>
      </form>
    </div>
    
  </main>
</template>

<style scoped>
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 50px 20px;
}

.controls {
  display: flex;
  gap: 20px;
  margin-bottom: 40px;
}

.btn {
  padding: 14px 28px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
}
.btn:disabled { 
  opacity: 0.5;
  cursor: not-allowed;
  box-shadow: none;
}

.btn-start {
  background-color: #3b82f6;
  color: white;
}

.btn-start:hover:not(:disabled) {
  background-color: #2563eb;
}

.btn-recording {
  background-color: #ef4444;
  color: white;
  animation: pulse 1.5s infinite;
}

.btn-stop {
  background-color: #334155;
  color: white;
  border: 1px solid #475569;
}

.btn-stop:hover:not(:disabled) {
  background-color: #475569;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
  70% { box-shadow: 0 0 0 15px rgba(239, 68, 68, 0); }
  100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
}

/* Desain Form  */
.form-wrapper {
  width: 100%;
  max-width: 420px;
}
.form-card {
  background-color: #1e293b;
  padding: 35px;
  border-radius: 12px;
  border: 1px solid #334155;
  box-shadow: 0 15px 35px rgba(0,0,0,0.5);
}
.form-card h2 {
  text-align: center;
  margin-bottom: 8px;
  color: #f8fafc;
}
.subtitle {
  color: #94a3b8;
  font-size: 0.9rem;
  text-align: center;
  margin-bottom: 30px;
}

.input-group {
  margin-bottom: 20px;
}
.input-group label {
  display: block;
  margin-bottom: 8px;
  color: #cbd5e1;
  font-weight: 500;
  font-size: 0.95rem;
}
.input-group input {
  width: 100%;
  padding: 14px;
  border-radius: 8px;
  border: 1px solid #475569;
  background-color: #0f172a;
  color: white;
  font-size: 1rem;
  transition: border 0.2s;
}
.input-group input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2); }

.btn-submit {
  width: 100%;
  padding: 16px; 
  background-color: #3b82f6;
  color: white;
  border: none; 
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold; 
  cursor: pointer;
  margin-top: 15px;
  transition: 0.2s;
}
.btn-submit:hover {
  background-color: #2563eb;
}
</style>