export type CatStage = 1 | 2 | 3 | 4 | 5 | 6;
export type MoodId = 'luar-biasa' | 'senang' | 'biasa' | 'kurang' | 'sedih';

export interface EvolutionStageInfo {
  level: CatStage;
  name: string;
  badge: string;
  minChecks: number;
  description: string;
  accentBg: string;
}

export interface MoodInfo {
  id: MoodId;
  label: string;
  color: string;
  softBg: string;
  borderColor: string;
  tagline: string;
}

export interface PricingTier {
  id: 'early' | 'launching' | 'normal';
  label: string;
  price: string;
  quotaLabel: string;
  status: 'sold-out' | 'active' | 'upcoming';
}

export const SITE_CONFIG = {
  brand: {
    name: 'Habbies',
    tagline: 'Build Activity',
    fullName: 'Habbies — Build Activity',
    mascotName: 'Mochi',
    year: 2027,
    copyrightYear: 2026,
  },
  links: {
    lynkCheckout: 'https://lynk.id/aulieorelekid',
    github: 'https://github.com/codecryptide/HabbiesActivity',
  },
  pricing: {
    activeTier: 'launching' as const,
    currentPrice: 'Rp19.900',
    normalPrice: 'Rp29.900',
    discountLabel: 'Hemat 33%',
    remainingSlots: 27,
    totalLaunchSlots: 40,
    soldCount: 23,
    bonusBanner: 'Bonus: Planner 12 Bulan 2027 + Akses Web App Habbies Gratis',
    deliverables: [
      'Template Google Sheets Habbies 2027 (Tab Mulai, Dashboard, Habit, Mood, Resolusi, Galeri Mochi)',
      'Akses penuh Web App Habit Tracker langsung di browser (gratis selamanya)',
      'Bonus update planner 12 bulan 2027 & custom menu Apps Script',
      'Panduan PDF setup cepat + video tutorial langkah demi langkah',
    ],
    tiers: [
      {
        id: 'early',
        label: 'Early Bird',
        price: 'Rp14.900',
        quotaLabel: '10 pembeli pertama',
        status: 'sold-out',
      },
      {
        id: 'launching',
        label: 'Harga Launching',
        price: 'Rp19.900',
        quotaLabel: 'Pembeli ke 11–50',
        status: 'active',
      },
      {
        id: 'normal',
        label: 'Harga Normal',
        price: 'Rp29.900',
        quotaLabel: 'Setelah 50 pembeli',
        status: 'upcoming',
      },
    ] as PricingTier[],
  },
  marqueeItems: [
    'Web App Habit Tracker Nyata',
    'Template Google Sheets 2027',
    '6 Tahap Evolusi Kucing Mochi',
    'Kalender Mood Chibi Harian',
    'Resolusi & Milestone 2027',
    'Anti-Malas: Mochi Ngambek',
    'Export CSV ke Google Sheets',
    'Sekali Bayar · Tanpa Langganan',
  ],
  evolutionStages: [
    {
      level: 1,
      name: 'Mochi di Kardus',
      badge: 'Level 1',
      minChecks: 0,
      description: 'Hari pertama. Mochi masih meringkuk ngantuk di dalam kardus Habbies, nungguin centang pertamamu.',
      accentBg: '#FFF1E2',
    },
    {
      level: 2,
      name: 'Kitten Penasaran',
      badge: 'Level 2',
      minChecks: 1,
      description: 'Telinga mulai tegak! Mochi keluar dari kardus sambil melirik mainan benang wol karena kamu mulai bergerak.',
      accentBg: '#FFEDE4',
    },
    {
      level: 3,
      name: 'Kucing Lincah',
      badge: 'Level 3',
      minChecks: 3,
      description: 'Kamu mulai konsisten! Mochi pakai kalung lonceng mint dan ekornya bergoyang semangat tiap hari.',
      accentBg: '#E7F6EE',
    },
    {
      level: 4,
      name: 'Kucing Ceria',
      badge: 'Level 4',
      minChecks: 6,
      description: 'Pita berry pertama terpasang. Kebiasaan kecil yang kamu rawat mulai kelihatan hasilnya!',
      accentBg: '#FCE8EF',
    },
    {
      level: 5,
      name: 'Glow Up Mochi',
      badge: 'Level 5',
      minChecks: 10,
      description: 'Jubah bintang dan kilau emas! Aktivitas harianmu sudah mengalir otomatis seperti sihir.',
      accentBg: '#FFF4D4',
    },
    {
      level: 6,
      name: 'Royal Mochi',
      badge: 'Level 6',
      minChecks: 15,
      description: 'Mahkota emas! Habit ini resmi jadi bagian dari dirimu — selamat jadi Master Habbies!',
      accentBg: '#FFE8D6',
    },
  ] as EvolutionStageInfo[],
  moods: [
    {
      id: 'luar-biasa',
      label: 'Luar biasa',
      color: '#E9AE42',
      softBg: '#FFF4D4',
      borderColor: '#F3CB72',
      tagline: 'Energi penuh & super produktif!',
    },
    {
      id: 'senang',
      label: 'Senang',
      color: '#6AB894',
      softBg: '#E4F6EC',
      borderColor: '#9CD6B9',
      tagline: 'Hari berjalan hangat dan ringan.',
    },
    {
      id: 'biasa',
      label: 'Biasa',
      color: '#92B4E8',
      softBg: '#EAF2FF',
      borderColor: '#BDD2F3',
      tagline: 'Tenang, stabil, tetap jalan pelan.',
    },
    {
      id: 'kurang',
      label: 'Kurang',
      color: '#D88D63',
      softBg: '#FFEDE4',
      borderColor: '#F2BFA2',
      tagline: 'Agak lelah, cukup 1 langkah kecil.',
    },
    {
      id: 'sedih',
      label: 'Sedih',
      color: '#C84B6B',
      softBg: '#FCE8EF',
      borderColor: '#F2B2C3',
      tagline: 'Mochi peluk dulu. Besok coba lagi.',
    },
  ] as MoodInfo[],
  features: [
    {
      id: 'mochi-habit',
      title: 'Mochi di setiap habit',
      desc: 'Tiap aktivitas punya kucing chibi sendiri yang berevolusi dari kardus sampai jadi Royal Mochi.',
      tag: 'Web App + Sheets',
    },
    {
      id: 'webapp-live',
      title: 'Web App Habit Tracker Nyata',
      desc: 'Langsung pakai di browser HP atau laptop tanpa login ribet. Data otomatis tersimpan lokal & bisa di-backup.',
      tag: 'Langsung Pakai',
    },
    {
      id: 'mood-calendar',
      title: 'Kalender mood kucing',
      desc: 'Pilih perasaan harianmu dan catat jurnal singkat—kalender bulanan otomatis terisi ekspresi Mochi.',
      tag: 'Web App + Sheets',
    },
    {
      id: 'resolusi-2027',
      title: 'Resolusi & Target 2027',
      desc: 'Pecah target tahunan jadi ceklis bulanan lengkap dengan kolom "Kenapa ini penting?" dan progress bar.',
      tag: 'Web App + Sheets',
    },
    {
      id: 'google-sheets',
      title: 'Template Google Sheets rapi',
      desc: 'Sekali salin ke Google Drive, siap dipakai di laptop, iPad, atau HP. Dilengkapi custom menu Apps Script.',
      tag: 'Google Sheets',
    },
    {
      id: 'streak-countdown',
      title: 'Streak & hitung mundur 2027',
      desc: 'Pantau current streak, rekor terbaik, konsistensi mingguan, dan peringatan halus saat Mochi mulai ngambek.',
      tag: 'Otomatis WIB',
    },
  ],
  faqs: [
    {
      q: 'Apa bedanya Web App Habbies dengan Template Google Sheets?',
      a: 'Keduanya saling melengkapi! Web App Habbies bisa langsung kamu pakai GRATIS sekarang juga di browser untuk centang habit harian, isi mood, dan melacak resolusi secara cepat (tersimpan otomatis di perangkatmu + bisa export CSV). Sedangkan paket Google Sheets di Lynk.id memberi file spreadsheet lengkap di Google Drive pribadi yang sinkron antar perangkat dan bisa kamu kustomisasi bebas.',
    },
    {
      q: 'Apakah data di Web App Habbies aman dan tersimpan?',
      a: 'Ya! Semua habit, streak, mood, dan resolusimu tersimpan otomatis di browser (LocalStorage) tanpa perlu bikin akun atau langganan. Kamu juga bisa klik tombol Export Backup (.json) kapan saja atau Export CSV untuk dibuka di Google Sheets.',
    },
    {
      q: 'Untuk Template Google Sheets, apakah butuh aplikasi berbayar?',
      a: 'Tidak perlu. Cukup akun Google / Gmail gratis. Bisa dipakai lewat browser di laptop/PC, iPad, atau aplikasi Google Sheets gratis di Android & iOS.',
    },
    {
      q: 'Bagaimana cara mendapatkan Google Sheets setelah checkout di Lynk.id?',
      a: 'Begitu pembayaran (QRIS, e-wallet, atau transfer bank) berhasil di Lynk.id, kamu langsung menerima akses halaman & email otomatis berisi panduan PDF, tombol "Buat Salinan" ke Google Drive, dan video tutorial singkat.',
    },
    {
      q: 'Kenapa muncul peringatan izin Google Apps Script di Sheets?',
      a: 'Google selalu menampilkan konfirmasi standar saat sheet memiliki menu kustom (menu Mochi untuk tambah/hapus habit rapi). Script hanya berjalan di file salinan milikmu sendiri dan tidak mengakses data lain di Google Drive-mu.',
    },
    {
      q: 'Apakah ini sekali bayar atau langganan bulanan?',
      a: '100% sekali bayar untuk Template Google Sheets (lisensi pemakaian pribadi selamanya), dan Web App Habbies gratis digunakan langsung. Karena produk digital langsung terkirim, tidak ada refund otomatis, namun kami siap bantu jika ada kendala setup.',
    },
  ],
  demoHabits: [
    { id: 'd1', name: 'Minum air 8 gelas', icon: '💧', nudge: 'Coba centang!' },
    { id: 'd2', name: 'Olahraga 15 menit', icon: '🏃' },
    { id: 'd3', name: 'Baca 10 halaman buku', icon: '📖' },
    { id: 'd4', name: 'Deep work 1 jam', icon: '💻' },
    { id: 'd5', name: 'Tidur sebelum jam 11', icon: '🌙' },
  ],
};

/**
 * Calculates days remaining until Jan 1, 2027 strictly in WIB (UTC+7).
 */
export function getDaysUntil2027WIB(): number {
  const now = new Date();
  const wibOffsetMs = 7 * 60 * 60 * 1000;
  const wibNow = new Date(now.getTime() + wibOffsetMs);
  const wibMidnight = Date.UTC(
    wibNow.getUTCFullYear(),
    wibNow.getUTCMonth(),
    wibNow.getUTCDate()
  );
  const target2027 = Date.UTC(2027, 0, 1);
  const diffDays = Math.ceil((target2027 - wibMidnight) / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
}

export function getStageFromChecks(totalChecks: number): CatStage {
  if (totalChecks >= 15) return 6;
  if (totalChecks >= 10) return 5;
  if (totalChecks >= 6) return 4;
  if (totalChecks >= 3) return 3;
  if (totalChecks >= 1) return 2;
  return 1;
}

export function getStageInfo(level: CatStage): EvolutionStageInfo {
  return (
    SITE_CONFIG.evolutionStages.find((s) => s.level === level) ??
    SITE_CONFIG.evolutionStages[0]
  );
}

export function getMoodInfo(moodId: MoodId): MoodInfo {
  return (
    SITE_CONFIG.moods.find((m) => m.id === moodId) ?? SITE_CONFIG.moods[1]
  );
}
