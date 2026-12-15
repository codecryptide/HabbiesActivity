# Habbies — Build Activity 🐾

**Habbies — Build Activity** adalah platform habit tracker bergaya **Neo-Sticker Notebook** yang menggabungkan **Web App Habit Tracker interaktif** dan **Landing Page Template Google Sheets 2027** bersama maskot kucing calico chibi **Kiko**.

- **Checkout Google Sheets (Lynk.id):** https://lynk.id/aulieorelekid
- **Repository GitHub:** https://github.com/codecryptide/HabbiesActivity

---

## Ciri Khas & Fitur Utama

### 1. Identitas Visual Original ("Neo-Sticker Notebook")
- Kertas catatan *blueprint grid* `#FAF9F5` dengan outline tinta gelap `#16192C`, aksen **Matcha Emerald, Butter Yellow, Electric Cobalt, dan Tangerine Pop**, serta tipografi **Bricolage Grotesque + Plus Jakarta Sans + Space Mono**.
- **Karakter Kucing Calico Chibi "Kiko":** 6 form aktivitas unik (`Kiko Rebahan`, `Kiko Pemanasan`, `Kiko Fokus`, `Kiko Ngebut`, `Kiko Pro`, `Kiko Legend`) + mode **Kiko Meleleh 0% Baterai** jika bolos 3 hari berturut-turut.

### 2. Landing Page Interaktif Asimetris
- **Asymmetric Bento Hero + Playable Desk Widget:** Pengunjung bisa langsung mencentang 3 tugas awal & mengetuk Kiko di Hero untuk melihat XP & level naik secara real-time.
- **Character Select Arcade:** Pilih 6 form Kiko atau flip toggle **Mode Bolos 3 Hari (Meleleh 0%)**.
- **Dual-Workspace Sandbox & Preview:** Playground habit/mood interaktif berdampingan dengan jendela preview yang bisa di-switch antara **Mode Web App** dan **Mode Google Sheets**.
- **Asymmetric Bento Feature Wall, Perforated Ticket-Stub Pricing Pass, Comic FAQ Board, & Graphic Ink Footer.**

### 3. Web App Habit Tracker Nyata (`#app`)
- **Dashboard:** Sapaan nama yang bisa diedit, 4 KPI (*Streak Aktif*, *Best Streak*, *Total Centang*, *Konsistensi 7 Hari*), status Kiko (termasuk deteksi otomatis mode *meleleh 0%*), ceklis hari ini, dan grafik 7 hari.
- **Habit Tracker CRUD & Matriks 7 Hari:** Tambah/hapus aktivitas dengan pilihan ikon & kategori, plus evolusi Kiko di tiap baris habit.
- **Kalender Mood Harian:** Rekam 5 stiker mood Kiko (`Gaspol`, `Happy`, `Santai`, `Lowbat`, `Mellow`) + catatan refleksi harian.
- **Resolusi 2027:** Target tahunan lengkap dengan alasan *"Kenapa ini penting?"* dan ceklis 12 bulan (`Jan`–`Des`).
- **Backup & Integrasi Sheets:** Auto-save `localStorage`, **Export/Import JSON**, dan **Export CSV** siap buka di Google Sheets.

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

Kustomisasi teks, harga, slot launching, FAQ, dan link checkout terpusat di:
- `src/config/siteConfig.ts`
