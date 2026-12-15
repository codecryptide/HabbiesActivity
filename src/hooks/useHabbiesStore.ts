import { useEffect, useMemo, useRef, useState } from 'react';
import { CatStage, MoodId, getStageFromChecks } from '../config/siteConfig';
import {
  GoogleSheetsConfig,
  downloadFullSpreadsheetWorkbook,
  isValidAppsScriptUrl,
  loadGoogleSheetsConfig,
  pingGoogleSheets,
  pullFromGoogleSheets,
  pushToGoogleSheets,
  saveGoogleSheetsConfig,
} from '../services/googleSheetsSync';

export type HabitCategory = 'Kesehatan' | 'Produktivitas' | 'Belajar' | 'Mindfulness' | 'Finansial';

export interface HabitItem {
  id: string;
  name: string;
  icon: string;
  category: HabitCategory;
  targetPerWeek: number;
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
  months: boolean[];
}

export interface DailySaveRecord {
  dateKey: string;
  savedAt: string;
  doneCount: number;
  totalHabits: number;
  pct: number;
  syncedToSheets: boolean;
}

export interface HabbiesData {
  userName: string;
  habits: HabitItem[];
  moods: Record<string, MoodEntry>;
  resolutions: ResolutionItem[];
  dailyNotes: Record<string, string>;
  savedDays: Record<string, DailySaveRecord>;
}

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'error';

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

export function shiftDateKey(dateKey: string, deltaDays: number): string {
  const d = new Date(`${dateKey}T00:00:00`);
  d.setDate(d.getDate() + deltaDays);
  return formatDateKey(d);
}

export function formatIndonesianDate(dateKey: string): string {
  const d = new Date(`${dateKey}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateKey;
  return d.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function getLastNDays(
  count: number,
  anchorDateKey?: string
): { key: string; shortDay: string; dayNum: number; isToday: boolean }[] {
  const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const todayKey = getTodayKey();
  const anchor = anchorDateKey ? new Date(`${anchorDateKey}T00:00:00`) : new Date();
  const result = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(anchor);
    d.setDate(anchor.getDate() - i);
    const key = formatDateKey(d);
    result.push({
      key,
      shortDay: dayNames[d.getDay()],
      dayNum: d.getDate(),
      isToday: key === todayKey,
    });
  }
  return result;
}

function createSeedData(): HabbiesData {
  const days = getLastNDays(7).map((d) => d.key);
  const [d0, d1, d2, d3, d4, d5, d6] = days;

  return {
    userName: 'Bara',
    habits: [
      {
        id: 'h-water',
        name: 'Minum air 8 gelas',
        icon: '💧',
        category: 'Kesehatan',
        targetPerWeek: 7,
        createdAt: d0,
        logs: { [d0]: true, [d1]: true, [d2]: true, [d3]: true, [d4]: true, [d5]: true, [d6]: true },
      },
      {
        id: 'h-move',
        name: 'Olahraga / jalan 15 menit',
        icon: '🏃',
        category: 'Kesehatan',
        targetPerWeek: 5,
        createdAt: d0,
        logs: { [d0]: true, [d1]: true, [d3]: true, [d4]: true, [d5]: true },
      },
      {
        id: 'h-read',
        name: 'Baca 10 halaman buku',
        icon: '📖',
        category: 'Belajar',
        targetPerWeek: 6,
        createdAt: d0,
        logs: { [d1]: true, [d2]: true, [d3]: true, [d5]: true, [d6]: true },
      },
      {
        id: 'h-focus',
        name: 'Deep work 1 jam tanpa distraksi',
        icon: '💻',
        category: 'Produktivitas',
        targetPerWeek: 5,
        createdAt: d0,
        logs: { [d0]: true, [d2]: true, [d4]: true, [d5]: true },
      },
      {
        id: 'h-sleep',
        name: 'Tidur sebelum jam 23.00',
        icon: '🌙',
        category: 'Mindfulness',
        targetPerWeek: 6,
        createdAt: d0,
        logs: { [d1]: true, [d3]: true, [d4]: true },
      },
    ],
    moods: {
      [d3]: { mood: 'senang', note: 'Berhasil olahraga pagi, badan terasa segar!' },
      [d4]: { mood: 'luar-biasa', note: 'Deep work selesai lebih cepat dari target.' },
      [d5]: { mood: 'senang', note: 'Konsisten minum air dan tidur tepat waktu.' },
      [d6]: { mood: 'senang', note: 'Siap membangun aktivitas harian bareng Kiko!' },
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
        title: 'Sisihkan dana darurat rutin tiap bulan',
        why: 'Membangun ketenangan finansial dan disiplin menabung.',
        months: [true, false, false, false, false, false, false, false, false, false, false, false],
      },
    ],
    dailyNotes: {
      [d5]: 'Hari yang solid, hampir semua habit inti selesai.',
      [d6]: 'Fokus selesaikan habit pagi dulu sebelum mulai kerja.',
    },
    savedDays: {
      [d5]: {
        dateKey: d5,
        savedAt: new Date(Date.now() - 86400000).toISOString(),
        doneCount: 4,
        totalHabits: 5,
        pct: 80,
        syncedToSheets: false,
      },
    },
  };
}

function normalizeLoadedData(parsed: Partial<HabbiesData>): HabbiesData {
  const habits: HabitItem[] = Array.isArray(parsed.habits)
    ? parsed.habits.map((h) => ({
        id: h.id || `h-${Math.random().toString(36).slice(2, 8)}`,
        name: h.name || 'Aktivitas',
        icon: h.icon || '✨',
        category: h.category || 'Produktivitas',
        targetPerWeek: typeof h.targetPerWeek === 'number' ? h.targetPerWeek : 7,
        createdAt: h.createdAt || getTodayKey(),
        logs: h.logs && typeof h.logs === 'object' ? h.logs : {},
      }))
    : [];

  return {
    userName: parsed.userName || 'Bara',
    habits,
    moods: parsed.moods && typeof parsed.moods === 'object' ? parsed.moods : {},
    resolutions: Array.isArray(parsed.resolutions) ? parsed.resolutions : [],
    dailyNotes:
      parsed.dailyNotes && typeof parsed.dailyNotes === 'object' ? parsed.dailyNotes : {},
    savedDays:
      parsed.savedDays && typeof parsed.savedDays === 'object' ? parsed.savedDays : {},
  };
}

function loadInitialData(): HabbiesData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedData();
    const parsed = JSON.parse(raw) as Partial<HabbiesData>;
    if (!parsed || !Array.isArray(parsed.habits)) return createSeedData();
    return normalizeLoadedData(parsed);
  } catch {
    return createSeedData();
  }
}

export function useHabbiesStore() {
  const [data, setData] = useState<HabbiesData>(loadInitialData);
  const [syncConfig, setSyncConfig] = useState<GoogleSheetsConfig>(loadGoogleSheetsConfig);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [syncMessage, setSyncMessage] = useState<string>('');
  const autoSyncTimerRef = useRef<number | null>(null);
  const isFirstRenderRef = useRef(true);

  const isSheetsConnected = isValidAppsScriptUrl(syncConfig.webAppUrl);

  // Persist local data immediately
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  // Persist Google Sheets sync config
  useEffect(() => {
    saveGoogleSheetsConfig(syncConfig);
  }, [syncConfig]);

  // Optional debounced auto-sync to Google Sheets when connected & autoSync is enabled
  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    if (!isSheetsConnected || !syncConfig.autoSync) return;

    if (autoSyncTimerRef.current) {
      window.clearTimeout(autoSyncTimerRef.current);
    }

    autoSyncTimerRef.current = window.setTimeout(async () => {
      setSyncStatus('syncing');
      const res = await pushToGoogleSheets(
        syncConfig.webAppUrl,
        syncConfig.secretToken,
        data,
        'saveDaily',
        getTodayKey()
      );
      if (res.ok) {
        setSyncStatus('synced');
        setSyncMessage('Auto-sync ke Google Sheets berhasil.');
        setSyncConfig((prev) => ({
          ...prev,
          spreadsheetName: res.spreadsheetName || prev.spreadsheetName,
          spreadsheetUrl: res.spreadsheetUrl || prev.spreadsheetUrl,
          lastSyncedAt: res.syncedAt || new Date().toISOString(),
        }));
      } else {
        setSyncStatus('error');
        setSyncMessage(res.error || 'Auto-sync gagal.');
      }
    }, 2400);

    return () => {
      if (autoSyncTimerRef.current) {
        window.clearTimeout(autoSyncTimerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.habits, data.moods, data.resolutions, data.dailyNotes]);

  const setUserName = (name: string) => {
    setData((prev) => ({ ...prev, userName: name }));
  };

  const addHabit = (
    name: string,
    icon: string,
    category: HabitCategory,
    targetPerWeek = 7
  ) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const newHabit: HabitItem = {
      id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmed,
      icon: icon || '✨',
      category,
      targetPerWeek: Math.min(7, Math.max(1, targetPerWeek)),
      createdAt: getTodayKey(),
      logs: {},
    };
    setData((prev) => ({ ...prev, habits: [...prev.habits, newHabit] }));
  };

  const updateHabit = (
    id: string,
    updates: Partial<Pick<HabitItem, 'name' | 'icon' | 'category' | 'targetPerWeek'>>
  ) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === id
          ? {
              ...h,
              ...updates,
              name: updates.name !== undefined ? updates.name.trim() || h.name : h.name,
            }
          : h
      ),
    }));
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

  const setDailyNote = (dateKey: string, note: string) => {
    setData((prev) => ({
      ...prev,
      dailyNotes: {
        ...prev.dailyNotes,
        [dateKey]: note,
      },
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

  /**
   * Explicit "Save Progress Per Daily":
   * Records a permanent daily snapshot in localStorage AND pushes to Google Sheets if connected.
   */
  const saveDailyProgress = async (dateKey: string) => {
    const doneCount = data.habits.filter((h) => Boolean(h.logs[dateKey])).length;
    const totalHabits = data.habits.length;
    const pct = totalHabits > 0 ? Math.round((doneCount / totalHabits) * 100) : 0;
    const nowIso = new Date().toISOString();

    const nextRecord: DailySaveRecord = {
      dateKey,
      savedAt: nowIso,
      doneCount,
      totalHabits,
      pct,
      syncedToSheets: false,
    };

    const nextData: HabbiesData = {
      ...data,
      savedDays: {
        ...data.savedDays,
        [dateKey]: nextRecord,
      },
    };

    setData(nextData);

    if (!isSheetsConnected) {
      setSyncStatus('idle');
      setSyncMessage(`Progress ${dateKey} tersimpan di perangkat (hubungkan Google Sheets untuk sync cloud).`);
      return { ok: true, syncedToSheets: false };
    }

    setSyncStatus('syncing');
    setSyncMessage(`Menyimpan progress ${dateKey} ke Google Sheets...`);

    const res = await pushToGoogleSheets(
      syncConfig.webAppUrl,
      syncConfig.secretToken,
      nextData,
      'saveDaily',
      dateKey
    );

    if (res.ok) {
      const syncedAt = res.syncedAt || new Date().toISOString();
      setData((prev) => ({
        ...prev,
        savedDays: {
          ...prev.savedDays,
          [dateKey]: { ...nextRecord, savedAt: syncedAt, syncedToSheets: true },
        },
      }));
      setSyncConfig((prev) => ({
        ...prev,
        spreadsheetName: res.spreadsheetName || prev.spreadsheetName,
        spreadsheetUrl: res.spreadsheetUrl || prev.spreadsheetUrl,
        lastSyncedAt: syncedAt,
      }));
      setSyncStatus('synced');
      setSyncMessage(`Progress ${dateKey} tersimpan di Google Sheets (${res.spreadsheetName || 'Google Drive'})!`);
      return { ok: true, syncedToSheets: true };
    }

    setSyncStatus('error');
    setSyncMessage(res.error || 'Gagal sync ke Google Sheets (data tetap aman di lokal).');
    return { ok: false, syncedToSheets: false, error: res.error };
  };

  const testAndConnectSheets = async (webAppUrl: string, secretToken: string) => {
    setSyncStatus('syncing');
    setSyncMessage('Menghubungkan ke Google Drive & Sheets...');
    const res = await pingGoogleSheets(webAppUrl, secretToken);
    if (res.ok) {
      setSyncConfig((prev) => ({
        ...prev,
        webAppUrl: webAppUrl.trim(),
        secretToken: secretToken.trim(),
        spreadsheetName: res.spreadsheetName,
        spreadsheetUrl: res.spreadsheetUrl,
      }));
      setSyncStatus('synced');
      setSyncMessage(`Terhubung ke "${res.spreadsheetName || 'Google Sheets'}" di Google Drive!`);
      return { ok: true, res };
    }
    setSyncStatus('error');
    setSyncMessage(res.error || 'Koneksi gagal.');
    return { ok: false, res };
  };

  const syncAllToSheets = async () => {
    if (!isSheetsConnected) {
      setSyncStatus('error');
      setSyncMessage('Masukkan Web App URL Google Apps Script terlebih dahulu.');
      return false;
    }
    setSyncStatus('syncing');
    setSyncMessage('Menyinkronkan seluruh data & format tab ke Google Sheets...');
    const res = await pushToGoogleSheets(
      syncConfig.webAppUrl,
      syncConfig.secretToken,
      data,
      'syncAll',
      getTodayKey()
    );
    if (res.ok) {
      const syncedAt = res.syncedAt || new Date().toISOString();
      setSyncConfig((prev) => ({
        ...prev,
        spreadsheetName: res.spreadsheetName || prev.spreadsheetName,
        spreadsheetUrl: res.spreadsheetUrl || prev.spreadsheetUrl,
        lastSyncedAt: syncedAt,
      }));
      setData((prev) => {
        const updatedSaved = { ...prev.savedDays };
        Object.keys(updatedSaved).forEach((k) => {
          updatedSaved[k] = { ...updatedSaved[k], syncedToSheets: true };
        });
        return { ...prev, savedDays: updatedSaved };
      });
      setSyncStatus('synced');
      setSyncMessage('Seluruh data berhasil ditulis ke 7 tab Google Sheets di Google Drive!');
      return true;
    }
    setSyncStatus('error');
    setSyncMessage(res.error || 'Gagal menyinkronkan ke Google Sheets.');
    return false;
  };

  const pullFromSheets = async () => {
    if (!isSheetsConnected) {
      setSyncStatus('error');
      setSyncMessage('Masukkan Web App URL Google Apps Script terlebih dahulu.');
      return false;
    }
    setSyncStatus('syncing');
    setSyncMessage('Mengambil data terbaru dari Google Drive...');
    const res = await pullFromGoogleSheets(syncConfig.webAppUrl, syncConfig.secretToken);
    if (res.ok && res.data) {
      setData(normalizeLoadedData(res.data));
      setSyncConfig((prev) => ({
        ...prev,
        spreadsheetName: res.spreadsheetName || prev.spreadsheetName,
        spreadsheetUrl: res.spreadsheetUrl || prev.spreadsheetUrl,
        lastSyncedAt: new Date().toISOString(),
      }));
      setSyncStatus('synced');
      setSyncMessage('Data dari Google Sheets berhasil dipulihkan ke perangkat ini!');
      return true;
    }
    if (res.ok && !res.data) {
      setSyncStatus('idle');
      setSyncMessage('Google Sheets terhubung, tetapi belum ada snapshot data. Klik "Push Semua ke Sheets" dulu.');
      return false;
    }
    setSyncStatus('error');
    setSyncMessage(res.error || 'Gagal mengambil data dari Google Sheets.');
    return false;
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
      setData(normalizeLoadedData(parsed));
      return true;
    } catch {
      return false;
    }
  };

  const exportHabitsCsv = () => {
    const days = getLastNDays(30);
    const header = ['Aktivitas', 'Kategori', 'Target/Minggu', 'Total Centang', ...days.map((d) => d.key)];
    const rows = data.habits.map((h) => {
      const total = Object.values(h.logs).filter(Boolean).length;
      return [
        `"${h.name.replace(/"/g, '""')}"`,
        h.category,
        String(h.targetPerWeek || 7),
        String(total),
        ...days.map((d) => (h.logs[d.key] ? 'TRUE' : 'FALSE')),
      ].join(',');
    });
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `habbies-daily-30days-${getTodayKey()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportFullWorkbook = () => {
    downloadFullSpreadsheetWorkbook(data, getTodayKey());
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

    let currentStreak = 0;
    const cursor = new Date();
    if (!allLoggedDates.has(formatDateKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (allLoggedDates.has(formatDateKey(cursor))) {
      currentStreak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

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
    const overallStage: CatStage = getStageFromChecks(Math.floor(totalCheckmarks / 2));

    const savedHistoryList = Object.values(data.savedDays).sort((a, b) =>
      b.dateKey.localeCompare(a.dateKey)
    );

    return {
      todayKey,
      totalCheckmarks,
      currentStreak,
      bestStreak,
      missedDaysInRow,
      isKikoMelted: missedDaysInRow >= 3,
      weeklyConsistencyPct,
      todayDoneCount,
      dailyRates,
      overallStage,
      savedHistoryList,
    };
  }, [data.habits, data.savedDays]);

  return {
    data,
    stats,
    syncConfig,
    setSyncConfig,
    syncStatus,
    syncMessage,
    isSheetsConnected,
    setUserName,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitDate,
    setDailyNote,
    setMoodForDate,
    addResolution,
    toggleResolutionMonth,
    deleteResolution,
    saveDailyProgress,
    testAndConnectSheets,
    syncAllToSheets,
    pullFromSheets,
    exportJson,
    importJson,
    exportHabitsCsv,
    exportFullWorkbook,
    resetDemoData,
  };
}
