# Habbies — Personal Notion-Style Daily Activity Tracker 🐾

**Habbies — Build Activity** adalah Web App Daily Activity Tracker pribadi bergaya **Notion Database** yang dimulai **100% bersih dari nol (`0`)** — tanpa template/dummy bawaan — dengan **real-time progress** dan **sinkronisasi dua arah ke Google Sheets di Google Drive pribadi Anda**.

- **Repository GitHub:** https://github.com/codecryptide/HabbiesActivity

---

## Fitur Utama

1. **Mulai Bersih dari Nol (`0`)**
   - Tidak ada habit, mood, atau resolusi bawaan. Semua aktivitas diisi berdasarkan kebutuhan Anda sendiri, dan semua metrik (`0%`, `0 hari streak`, `0 total selesai`, `LV.01 Kiko`) benar-benar tumbuh dari progres nyata Anda.
2. **Database Aktivitas Fleksibel ala Notion**
   - **3 Tipe Aktivitas:**
     - **Checklist (`Ya/Tidak`)** — centang 1 klik.
     - **Target Angka (`Counter`)** — angka & satuan bebas (misal `20 halaman`, `50 push-up`) dengan tombol `+/-` dan progres parsial real-time.
     - **Durasi (`Timer`)** — dilengkapi **live stopwatch Play/Pause** langsung di baris aktivitas + tombol cepat `+15m`.
   - **Tag / Kategori Bebas & Prioritas (`Tinggi`, `Sedang`, `Santai`)** + pencarian & filter status (`Semua`, `Belum`, `Selesai`).
3. **Real-Time Progress & Sinkronisasi Google Drive / Google Sheets**
   - Jam real-time, **Auto-Sync real-time (1.2 detik)**, tombol **Simpan & Sync ke Google Sheets**, **Riwayat Simpan Harian**, dan **Log Real-Time Sinkronisasi** lengkap dengan timestamp (`HH:MM:SS`) & latency (`ms`).
   - Script [`google-apps-script/Code.gs`](google-apps-script/Code.gs) otomatis membentuk 7 tab terformat rapi di Google Sheets Anda (`Dashboard`, `Daily_Log`, `Activity_Matrix`, `Mood_Journal`, `Resolusi_2027`, `Activities_Master`, `_AppState_JSON`).

---

## Setup Google Drive & Google Sheets (2 Menit)

1. Buka **Google Drive** → buat **Google Sheets baru** → klik **Extensions → Apps Script**.
2. Buka tab **Google Drive Sync** di Web App Habbies → klik **Salin Kode Code.gs (1-Klik)** → paste ke editor Apps Script → **Save**.
3. Pilih `setupHabbiesWorkbook` di toolbar atas → klik **Run** (izinkan akses).
4. Klik **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone*) → salin URL `/exec` → paste ke tab **Google Drive Sync** → klik **Test & Hubungkan**.

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
```
