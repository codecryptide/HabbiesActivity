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

export const SITE_CONFIG = {
  brand: {
    name: 'Habbies',
    tagline: 'Personal Daily Activity',
    fullName: 'Habbies — Build Activity',
    mascotName: 'Kiko',
    year: 2027,
  },
  links: {
    github: 'https://github.com/codecryptide/HabbiesActivity',
  },
  evolutionStages: [
    {
      level: 1,
      name: 'Kiko Rebahan',
      badge: 'LV.01',
      trait: 'Mode Santai',
      popWord: 'ZZZ...',
      minChecks: 0,
      description: 'Masih mager di atas bantal kuning sambil ditemani kopi. Butuh 1 centang kecil biar melek!',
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
