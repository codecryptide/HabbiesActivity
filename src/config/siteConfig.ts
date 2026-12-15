export type CatStage = 1 | 2 | 3 | 4 | 5 | 6;
export type MoodId = 'luar-biasa' | 'senang' | 'biasa' | 'kurang' | 'sedih';

export interface EvolutionStageInfo {
  level: CatStage;
  name: string;
  badge: string;
  trait: string;
  popWord: string;
  minChecks: number;
  description: string;
  cardBg: string;
  accentColor: string;
}

export interface MoodInfo {
  id: MoodId;
  label: string;
  color: string;
  softBg: string;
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
    mascotName: 'Kiko',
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
    discountLabel: 'HEMAT 33%',
    remainingSlots: 27,
    totalLaunchSlots: 40,
    soldCount: 23,
    bonusBanner: 'FREE BONUS: Update Planner 12 Bulan 2027 + Akses Web App Gratis Selamanya',
    deliverables: [
      'Template Google Sheets Habbies 2027 (Dashboard, Habit Matrix, Mood Calendar, Resolusi, Galeri Kiko)',
      'Akses penuh Web App Habit Tracker langsung di browser (tanpa login, gratis selamanya)',
      'Custom Menu Apps Script untuk tambah & hapus aktivitas 1 klik tanpa merusak rumus',
      'Panduan PDF setup 3 menit + video tutorial penggunaan lengkap',
    ],
    tiers: [
      {
        id: 'early',
        label: 'Early Bird',
        price: 'Rp14.900',
        quotaLabel: '10 slot pertama',
        status: 'sold-out',
      },
      {
        id: 'launching',
        label: 'Launching Pass',
        price: 'Rp19.900',
        quotaLabel: 'Slot 11–50',
        status: 'active',
      },
      {
        id: 'normal',
        label: 'Normal Pass',
        price: 'Rp29.900',
        quotaLabel: 'Setelah 50 slot',
        status: 'upcoming',
      },
    ] as PricingTier[],
  },
  evolutionStages: [
    {
      level: 1,
      name: 'Kiko Rebahan',
      badge: 'LV.01',
      trait: 'Mode Santai',
      popWord: 'ZZZ...',
      minChecks: 0,
      description: 'Masih mager di atas bantal kuning sambil ditemani secangkir kopi. Butuh 1 centang kecil biar melek!',
      cardBg: '#FFF6D1',
      accentColor: '#FF6B35',
    },
    {
      level: 2,
      name: 'Kiko Pemanasan',
      badge: 'LV.02',
      trait: 'Mulai Gerak',
      popWord: 'YOSH!',
      minChecks: 1,
      description: 'Ikat kepala olahraga sudah dipakai! Kiko mulai peregangan karena kamu resmi menuntaskan aksi pertama.',
      cardBg: '#FFE4D9',
      accentColor: '#FF6B35',
    },
    {
      level: 3,
      name: 'Kiko Fokus',
      badge: 'LV.03',
      trait: 'Builder Aktif',
      popWord: 'CHECK!',
      minChecks: 3,
      description: 'Kacamata bulat biru dan papan ceklis siap! Ritme aktivitas harianmu mulai terbentuk rapi.',
      cardBg: '#DBEAFE',
      accentColor: '#2563EB',
    },
    {
      level: 4,
      name: 'Kiko Ngebut',
      badge: 'LV.04',
      trait: 'Turbo Streak',
      popWord: 'WHOOSH!',
      minChecks: 6,
      description: 'Meluncur pakai skateboard hijau! Konsistensimu sudah punya momentum dan terasa ringan dijalani.',
      cardBg: '#D9F9EC',
      accentColor: '#10B981',
    },
    {
      level: 5,
      name: 'Kiko Pro',
      badge: 'LV.05',
      trait: 'Flow State',
      popWord: 'SUPER!',
      minChecks: 10,
      description: 'Headphone on, kristal XP melayang! Kamu sudah masuk zona produktif tanpa harus dipaksa.',
      cardBg: '#EFE9FF',
      accentColor: '#7C3AED',
    },
    {
      level: 6,
      name: 'Kiko Legend',
      badge: 'LV.06',
      trait: 'Master Habbies',
      popWord: 'LEGEND!',
      minChecks: 15,
      description: 'Piala emas + jubah juara! Aktivitas ini resmi jadi identitas barumu—level tertinggi Habbies!',
      cardBg: '#FFD23F',
      accentColor: '#16192C',
    },
  ] as EvolutionStageInfo[],
  moods: [
    {
      id: 'luar-biasa',
      label: 'Gaspol',
      color: '#10B981',
      softBg: '#D9F9EC',
      tagline: 'Energi penuh 100%, semua target dilibas!',
    },
    {
      id: 'senang',
      label: 'Happy',
      color: '#FFD23F',
      softBg: '#FFF6D1',
      tagline: 'Hari terasa asyik, ringan, dan menyenangkan.',
    },
    {
      id: 'biasa',
      label: 'Santai',
      color: '#2563EB',
      softBg: '#DBEAFE',
      tagline: 'Stabil, kalem, jalan pelan tapi pasti.',
    },
    {
      id: 'kurang',
      label: 'Lowbat',
      color: '#FF6B35',
      softBg: '#FFE4D9',
      tagline: 'Baterai tinggal dikit—cukup 1 langkah kecil.',
    },
    {
      id: 'sedih',
      label: 'Mellow',
      color: '#A78BFA',
      softBg: '#EFE9FF',
      tagline: 'Kiko selimutin dulu. Istirahat, besok gas lagi!',
    },
  ] as MoodInfo[],
  faqs: [
    {
      q: 'Apa beda Web App Habbies dengan Template Google Sheets 2027?',
      a: 'Keduanya dirancang saling melengkapi! Web App Habbies gratis selamanya dan bisa langsung kamu buka di browser HP/laptop untuk centang aktivitas kilat, isi mood harian, dan melihat evolusi Kiko. Sementara paket Google Sheets di Lynk.id memberi file spreadsheet lengkap di Google Drive pribadimu dengan dashboard tahunan, rumus otomatis, dan custom menu Apps Script.',
    },
    {
      q: 'Apakah data Web App Habbies aman tanpa bikin akun?',
      a: 'Sangat aman dan privat! Semua data habit, streak, mood, dan resolusimu tersimpan lokal di perangkatmu (LocalStorage) tanpa perlu login/langganan. Tersedia juga tombol Backup JSON, Restore JSON, dan Export CSV yang langsung bisa dibuka di Google Sheets.',
    },
    {
      q: 'Apakah Google Sheets Habbies butuh software berbayar?',
      a: 'Tidak sama sekali. Cukup akun Google/Gmail gratis. Bisa diakses lewat browser laptop/PC, iPad, atau aplikasi Google Sheets gratis di Android & iOS.',
    },
    {
      q: 'Bagaimana sistem pengiriman setelah checkout di Lynk.id?',
      a: 'Otomatis instan! Setelah bayar via QRIS, e-wallet, atau transfer bank di https://lynk.id/aulieorelekid, kamu langsung menerima akses halaman & email berisi link Salin Google Sheets, panduan PDF, dan video tutorial.',
    },
    {
      q: 'Kenapa Google Sheets meminta izin Apps Script saat pertama kali?',
      a: 'Itu konfirmasi standar Google karena template dilengkapi menu kustom Habbies untuk menambah/menghapus baris habit dengan rapi. Script hanya berjalan di file salinan milikmu sendiri.',
    },
    {
      q: 'Apakah sekali bayar atau berlangganan bulanan?',
      a: '100% sekali bayar untuk Template Google Sheets (lisensi pemakaian pribadi selamanya), dan Web App Habbies gratis digunakan langsung. Karena produk digital terkirim otomatis, tidak ada refund otomatis, namun kami siap membantu jika ada kendala setup.',
    },
  ],
  demoHabits: [
    { id: 'd1', name: 'Minum air 8 gelas', icon: '💧', xp: 25 },
    { id: 'd2', name: 'Olahraga / stretching 15 mnt', icon: '🏃', xp: 30 },
    { id: 'd3', name: 'Baca 10 halaman buku', icon: '📖', xp: 25 },
    { id: 'd4', name: 'Deep work 1 jam fokus', icon: '💻', xp: 40 },
    { id: 'd5', name: 'Tidur sebelum jam 23.00', icon: '🌙', xp: 30 },
  ],
};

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
