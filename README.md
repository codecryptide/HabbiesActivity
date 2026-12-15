# Habbies — Personal Daily Habit Tracker 🐾

**Habbies — Build Activity (Personal Edition)** adalah Web App Daily Habit Tracker pribadi siap pakai dengan maskot kucing calico chibi **Kiko**, dilengkapi **penyimpanan progress per hari (per-daily save)** dan **integrasi dua arah langsung ke Google Sheets di Google Drive pribadi Anda**.

- **Repository GitHub:** https://github.com/codecryptide/HabbiesActivity

---

## Fitur Utama

1. **Harian & Dashboard (`Save Progress Per Daily`)**
   - **Date Navigator:** Pilih tanggal hari ini, kemarin, atau tanggal kapan saja untuk mencatat & melihat progress harian.
   - **Ceklis Habit Harian + Mood + Catatan Refleksi:** Simpan snapshot harian dalam 1 klik (*Simpan Progress Hari Ini*) ke perangkat dan langsung kirim ke Google Sheets di Google Drive.
   - **Riwayat Simpan Harian:** Lihat daftar tanggal yang sudah disimpan beserta status sinkronisasi (`☁️ GOOGLE SHEETS` / `💾 LOKAL`).
   - **Kiko Companion:** 6 form evolusi (`Kiko Rebahan` → `Kiko Legend`) + deteksi otomatis mode **Meleleh 0% Baterai** jika 3 hari berturut-turut tidak ada centang.
2. **Habit & Matriks (`7 Hari` / `14 Hari`)**
   - Tambah, **Edit**, dan Hapus habit lengkap dengan ikon, kategori, dan **target mingguan (`1–7x/minggu`)**.
   - Setiap baris habit menumbuhkan karakter Kiko-nya sendiri.
3. **Kalender Mood Bulanan & Resolusi 2027**
   - 5 stiker mood ekspresif (`Gaspol`, `Happy`, `Santai`, `Lowbat`, `Mellow`) + catatan harian.
   - Target tahunan 2027 dengan alasan *"Kenapa ini penting?"* dan ceklis 12 bulan (`Jan`–`Des`).
4. **Integrasi Penuh Google Drive & Google Sheets (`google-apps-script/Code.gs`)**
   - Otomatis membentuk **7 tab terformat rapi** di Google Sheets pada Google Drive pribadi Anda:
     `Dashboard`, `Daily_Log`, `Habit_Matrix` (checkboxes asli Google Sheets), `Mood_Journal`, `Resolusi_2027`, `Habits_Master`, dan `_AppState_JSON`.
   - Mendukung **Auto-Sync**, **Push Semua**, **Pull Data lintas perangkat (HP ↔ Laptop)**, serta **Download Multi-Tab Workbook (`.xls`)**, **Export CSV 30 Hari**, dan **Backup/Restore JSON**.

---

## Cara Menghubungkan ke Google Drive & Google Sheets (2 Menit)

1. Buka **Google Drive** Anda → buat **Google Sheets** baru (misal: `Habbies Daily Tracker`).
2. Klik menu **Extensions → Apps Script**.
3. Copy isi file [`google-apps-script/Code.gs`](google-apps-script/Code.gs) (atau klik tombol **Salin Kode Code.gs (1-Klik)** di tab **Google Drive Sync** pada Web App), paste ke editor Apps Script, lalu klik **Save**.
4. Pilih fungsi `setupHabbiesWorkbook` di toolbar atas → klik **Run** (izinkan akses ke Google Sheets Anda). Seluruh 7 tab otomatis dibuat & diformat rapi!
5. Klik **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
   - Klik **Deploy** lalu salin **Web App URL** (berakhiran `/exec`).
6. Buka Web App Habbies → masuk ke tab **Google Drive Sync** → paste **Web App URL** & **Personal Sync Token** (default: `habbies-personal-2027`) → klik **Test & Hubungkan**!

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
