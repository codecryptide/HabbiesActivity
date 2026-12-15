import { useEffect, useMemo, useState } from 'react';
import { CatStage, MoodId, getStageFromChecks } from '../config/siteConfig';

export type HabitCategory = 'Kesehatan' | 'Produktivitas' | 'Belajar' | 'Mindfulness' | 'Finansial';

export interface HabitItem {
  id: string;
  name: string;
  icon: string;
  category: HabitCategory;
  createdAt: string;
  logs: Record<string, boolean>;
}

export interface MoodEntry {
  mood: MoodId;
  note: string;
}

export interface ResolutionItem {
  id: string;
  title: string;
  why: string;
  months: boolean[]; // 12 months (Jan..Des)
}

export interface HabbiesData {
  userName: string;
  habits: HabitItem[];
  moods: Record<string, MoodEntry>;
  resolutions: ResolutionItem[];
}

const STORAGE_KEY = 'habbies_build_activity_v1';

export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTodayKey(): string {
  return formatDateKey(new Date());
}

export function getLastNDays(count: number): { key: string; shortDay: string; dayNum: number; isToday: boolean }[] {
  const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const result = [];
  const today = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    result.push({
      key: formatDateKey(d),
      shortDay: dayNames[d.getDay()],
      dayNum: d.getDate(),
      isToday: i === 0,
    });
  }
  return result;
}

function createSeedData(): HabbiesData {
  const days = getLastNDays(7).map((d) => d.key);
  const [d0, d1, d2, d3, d4, d5, d6] = days;

  return {
    userName: 'Sahabat Habbies',
    habits: [
      {
        id: 'h-water',
        name: 'Minum air 8 gelas',
        icon: '💧',
        category: 'Kesehatan',
        createdAt: d0,
        logs: { [d0]: true, [d1]: true, [d2]: true, [d3]: true, [d4]: true, [d5]: true, [d6]: true },
      },
      {
        id: 'h-move',
        name: 'Olahraga / jalan 15 menit',
        icon: '🏃',
        category: 'Kesehatan',
        createdAt: d0,
        logs: { [d0]: true, [d1]: true, [d3]: true, [d4]: true, [d5]: true },
      },
      {
        id: 'h-read',
        name: 'Baca 10 halaman buku',
        icon: '📖',
        category: 'Belajar',
        createdAt: d0,
        logs: { [d1]: true, [d2]: true, [d3]: true, [d5]: true, [d6]: true },
      },
      {
        id: 'h-focus',
        name: 'Deep work 1 jam tanpa distraksi',
        icon: '💻',
        category: 'Produktivitas',
        createdAt: d0,
        logs: { [d0]: true, [d2]: true, [d4]: true, [d5]: true },
      },
      {
        id: 'h-sleep',
        name: 'Tidur sebelum jam 11 malam',
        icon: '🌙',
        category: 'Mindfulness',
        createdAt: d0,
        logs: { [d1]: true, [d3]: true, [d4]: true },
      },
    ],
    moods: {
      [d2]: { mood: 'biasa', note: 'Hari cukup sibuk, tetap sempat baca buku.' },
      [d3]: { mood: 'senang', note: 'Berhasil olahraga pagi, badan terasa segar!' },
      [d4]: { mood: 'luar-biasa', note: 'Selesai deep work lebih cepat dari target.' },
      [d5]: { mood: 'senang', note: 'Konsisten minum air dan tidur tepat waktu.' },
      [d6]: { mood: 'senang', note: 'Siap membangun aktivitas positif bareng Mochi!' },
    },
    resolutions: [
      {
        id: 'r-1',
        title: 'Olahraga rutin 3x setiap minggu',
        why: 'Menjaga stamina, fokus kerja, dan kualitas tidur sepanjang 2027.',
        months: [true, true, true, false, false, false, false, false, false, false, false, false],
      },
      {
        id: 'r-2',
        title: 'Selesaikan 12 buku pengembangan diri',
        why: 'Minimal 1 buku per bulan agar pola pikir & skill terus bertumbuh.',
        months: [true, true, false, false, false, false, false, false, false, false, false, false],
      },
      {
        id: 'r-3',
        title: 'Sisihkan dana darurat tiap bulan',
        why: 'Membangun ketenangan finansial dan disiplin menabung.',
        months: [true, false, false, false, false, false, false, false, false, false, false, false],
      },
    ],
  };
}

function loadInitialData(): HabbiesData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedData();
    const parsed = JSON.parse(raw) as Partial<HabbiesData>;
    if (!parsed || !Array.isArray(parsed.habits)) return createSeedData();
    return {
      userName: parsed.userName || 'Sahabat Habbies',
      habits: parsed.habits,
      moods: parsed.moods || {},
      resolutions: Array.isArray(parsed.resolutions) ? parsed.resolutions : [],
    };
  } catch {
    return createSeedData();
  }
}

export function useHabbiesStore() {
  const [data, setData] = useState<HabbiesData>(loadInitialData);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [data]);

  const setUserName = (name: string) => {
    setData((prev) => ({ ...prev, userName: name }));
  };

  const addHabit = (name: string, icon: string, category: HabitCategory) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const newHabit: HabitItem = {
      id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmed,
      icon: icon || '✨',
      category,
      createdAt: getTodayKey(),
      logs: {},
    };
    setData((prev) => ({ ...prev, habits: [...prev.habits, newHabit] }));
  };

  const deleteHabit = (id: string) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== id),
    }));
  };

  const toggleHabitDate = (habitId: string, dateKey: string) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== habitId) return h;
        const nextLogs = { ...h.logs };
        if (nextLogs[dateKey]) {
          delete nextLogs[dateKey];
        } else {
          nextLogs[dateKey] = true;
        }
        return { ...h, logs: nextLogs };
      }),
    }));
  };

  const setMoodForDate = (dateKey: string, mood: MoodId, note: string) => {
    setData((prev) => ({
      ...prev,
      moods: {
        ...prev.moods,
        [dateKey]: { mood, note },
      },
    }));
  };

  const addResolution = (title: string, why: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const newRes: ResolutionItem = {
      id: `r-${Date.now()}`,
      title: trimmed,
      why: why.trim() || 'Untuk menjadi versi terbaik diriku di 2027.',
      months: Array(12).fill(false),
    };
    setData((prev) => ({ ...prev, resolutions: [...prev.resolutions, newRes] }));
  };

  const toggleResolutionMonth = (resId: string, monthIndex: number) => {
    setData((prev) => ({
      ...prev,
      resolutions: prev.resolutions.map((r) => {
        if (r.id !== resId) return r;
        const nextMonths = [...r.months];
        nextMonths[monthIndex] = !nextMonths[monthIndex];
        return { ...r, months: nextMonths };
      }),
    }));
  };

  const deleteResolution = (resId: string) => {
    setData((prev) => ({
      ...prev,
      resolutions: prev.resolutions.filter((r) => r.id !== resId),
    }));
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `habbies-backup-${getTodayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = (rawText: string): boolean => {
    try {
      const parsed = JSON.parse(rawText) as Partial<HabbiesData>;
      if (!parsed || !Array.isArray(parsed.habits)) return false;
      setData({
        userName: parsed.userName || 'Sahabat Habbies',
        habits: parsed.habits,
        moods: parsed.moods || {},
        resolutions: Array.isArray(parsed.resolutions) ? parsed.resolutions : [],
      });
      return true;
    } catch {
      return false;
    }
  };

  const exportHabitsCsv = () => {
    const days = getLastNDays(14);
    const header = ['Aktivitas', 'Kategori', 'Total Centang', ...days.map((d) => d.key)];
    const rows = data.habits.map((h) => {
      const total = Object.values(h.logs).filter(Boolean).length;
      return [
        `"${h.name.replace(/"/g, '""')}"`,
        h.category,
        String(total),
        ...days.map((d) => (h.logs[d.key] ? 'TRUE' : 'FALSE')),
      ].join(',');
    });
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `habbies-sheets-export-${getTodayKey()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetDemoData = () => {
    setData(createSeedData());
  };

  // Derived Analytics
  const stats = useMemo(() => {
    const todayKey = getTodayKey();
    const last7 = getLastNDays(7);
    const allLoggedDates = new Set<string>();
    let totalCheckmarks = 0;

    data.habits.forEach((h) => {
      Object.entries(h.logs).forEach(([k, val]) => {
        if (val) {
          totalCheckmarks += 1;
          allLoggedDates.add(k);
        }
      });
    });

    // Current streak (allowing today not yet finished if yesterday was logged)
    let currentStreak = 0;
    const cursor = new Date();
    if (!allLoggedDates.has(formatDateKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (allLoggedDates.has(formatDateKey(cursor))) {
      currentStreak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    // Best streak across all logged dates
    const sortedDates = Array.from(allLoggedDates).sort();
    let bestStreak = 0;
    let running = 0;
    for (let i = 0; i < sortedDates.length; i++) {
      if (i === 0) {
        running = 1;
      } else {
        const prev = new Date(`${sortedDates[i - 1]}T00:00:00`);
        const curr = new Date(`${sortedDates[i]}T00:00:00`);
        const diff = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
        running = diff === 1 ? running + 1 : 1;
      }
      if (running > bestStreak) bestStreak = running;
    }

    // Check missed days in a row (for Mochi ngambek)
    let missedDaysInRow = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      if (allLoggedDates.has(formatDateKey(d))) break;
      missedDaysInRow += 1;
    }

    const totalPossible7 = Math.max(1, data.habits.length * 7);
    let done7 = 0;
    const dailyRates = last7.map((day) => {
      const count = data.habits.filter((h) => h.logs[day.key]).length;
      done7 += count;
      return {
        ...day,
        count,
        pct: data.habits.length > 0 ? Math.round((count / data.habits.length) * 100) : 0,
      };
    });

    const weeklyConsistencyPct = Math.round((done7 / totalPossible7) * 100);
    const todayDoneCount = data.habits.filter((h) => h.logs[todayKey]).length;

    // Overall Mochi stage scales nicely across total checkmarks
    const overallStage: CatStage = getStageFromChecks(Math.floor(totalCheckmarks / 2));

    return {
      todayKey,
      totalCheckmarks,
      currentStreak,
      bestStreak,
      missedDaysInRow,
      isMochiSulking: missedDaysInRow >= 3,
      weeklyConsistencyPct,
      todayDoneCount,
      dailyRates,
      overallStage,
    };
  }, [data.habits]);

  return {
    data,
    stats,
    setUserName,
    addHabit,
    deleteHabit,
    toggleHabitDate,
    setMoodForDate,
    addResolution,
    toggleResolutionMonth,
    deleteResolution,
    exportJson,
    importJson,
    exportHabitsCsv,
    resetDemoData,
  };
}
