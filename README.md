# Habbies — Build Activity 🐾

**Habbies — Build Activity** adalah platform pembangunan kebiasaan (*habit tracker*) yang menggabungkan **Web App Habit Tracker interaktif** dan **Landing Page Template Google Sheets 2027** dengan maskot kucing chibi **Mochi** yang berevolusi 6 tahap.

- **Checkout Google Sheets (Lynk.id):** https://lynk.id/aulieorelekid
- **Repository GitHub:** https://github.com/codecryptide/HabbiesActivity

---

## Fitur Utama

### 1. Landing Page Interaktif
- **Hero Stage + Maskot Mochi Interaktif:** Kucing chibi SVG multi-part yang bisa diketuk (*tap to purr*), 4 wajah mood mengorbit, dan countdown otomatis ke 2027 berdasarkan zona waktu **WIB (UTC+7)**.
- **6-Stage Evolution Showcase (GSAP ScrollTrigger):** Mochi berevolusi dari *Level 1 (Mochi di Kardus)* hingga *Level 6 (Royal Mochi)* + kartu peringatan *Mochi Ngambek* di bawah awan hujan.
- **Interactive Mini Demo:** Pengunjung bisa langsung mencoba centang habit & memilih mood secara real-time di landing page.
- **3D iPad Preview:** Preview 4 tab (`Dashboard`, `Habit`, `Mood`, `Resolusi 2027`) lengkap dengan modal zoom.
- **Dual Pricing & FAQ:** Perbandingan Web App gratis vs paket Google Sheets 2027 sekali bayar via Lynk.id dengan tangga harga 3 tier dan FAQ accordion.

### 2. Web App Habit Tracker Nyata (`#app`)
- **Dashboard:** Sapaan nama yang bisa diedit, KPI (*Streak Aktif*, *Best Streak*, *Total Centang*, *Konsistensi 7 Hari*), status Mochi (termasuk deteksi otomatis mode *ngambek* jika 3 hari tidak ada centang), dan grafik aktivitas 7 hari.
- **Habit Tracker CRUD & Matriks 7 Hari:** Tambah/hapus aktivitas, pilih ikon & kategori, dan lihat Mochi tiap baris berevolusi sesuai jumlah centang.
- **Kalender Mood Harian:** Rekam 5 ekspresi mood Mochi + catatan refleksi harian pada kalender bulanan.
- **Resolusi 2027:** Target tahunan lengkap dengan alasan *"Kenapa ini penting?"* dan ceklis 12 bulan (`Jan`–`Des`).
- **Backup & Integrasi Sheets:** Tersimpan otomatis di `localStorage`, mendukung **Export/Import JSON** dan **Export CSV** yang siap dibuka di Google Sheets.

---

## Tech Stack
- **React 18 + TypeScript + Vite**
- **Tailwind CSS** (desain taktil pastel hangat, font *Fredoka* & *Nunito*)
- **GSAP + ScrollTrigger** (animasi scroll-pinned & micro-interaction elastis)
- **Lucide React** + **Custom Multi-part Animated SVG Rig**

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build untuk produksi:

```bash
npm run build
npm run preview
```

---

## Kustomisasi Cepat

Semua teks utama, harga, jumlah slot launching, daftar fitur, FAQ, dan link checkout terpusat di satu file:
- `src/config/siteConfig.ts`

Cukup ubah file tersebut lalu jalankan `git push` untuk memperbarui website saat sudah terhubung ke Cloudflare Pages / Vercel.

---

## Deploy Gratis dari GitHub

1. **Cloudflare Pages (Rekomendasi):**
   - Hubungkan repo `codecryptide/HabbiesActivity`.
   - Build command: `npm run build`
   - Build output directory: `dist`
2. **Vercel:**
   - Import repo GitHub → preset otomatis Vite → klik **Deploy**.
