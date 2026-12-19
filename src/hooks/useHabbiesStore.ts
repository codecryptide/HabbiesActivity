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
import { loadFromLocalDiskDb, saveToLocalDiskDb } from '../services/localDiskStorage';

export type ActivityType = 'check' | 'counter' | 'duration';
export type ActivityPriority = 'Tinggi' | 'Sedang' | 'Santai';

export interface ActivityItem {
  id: string;
  name: string;
  icon: string;
  tag: string;
  priority: ActivityPriority;
  type: ActivityType;
  targetValue: number;
  unit: string;
  targetPerWeek: number;
  createdAt: string;
  /** Numeric progress per YYYY-MM-DD (1 = checked for 'check'; numeric count/minutes for 'counter'/'duration') */
  logs: Record<string, number>;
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

export interface SyncLogEntry {
  id: string;
  time: string;
  target: 'Google Sheets' | 'Disk Lokal' | 'Browser';
  action: string;
  detail: string;
  ok: boolean;
  latencyMs?: number;
}

export interface HabbiesData {
  userName: string;
  habits: ActivityItem[];
  moods: Record<string, MoodEntry>;
  resolutions: ResolutionItem[];
  dailyNotes: Record<string, string>;
  savedDays: Record<string, DailySaveRecord>;
}

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'error';

const STORAGE_KEY = 'habbies_notion_clean_v2';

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

export function formatTimeHMS(date: Date = new Date()): string {
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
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

export function isActivityCompletedOnDate(item: ActivityItem, dateKey: string): boolean {
  const val = Number(item.logs[dateKey] || 0);
  const target = item.type === 'check' ? 1 : Math.max(1, item.targetValue || 1);
  return val >= target;
}

export function getActivityProgressRatio(item: ActivityItem, dateKey: string): number {
  const val = Number(item.logs[dateKey] || 0);
  const target = item.type === 'check' ? 1 : Math.max(1, item.targetValue || 1);
  return Math.min(1, Math.max(0, val / target));
}

function isDataEmpty(d: HabbiesData): boolean {
  return (
    d.habits.length === 0 &&
    Object.keys(d.moods).length === 0 &&
    d.resolutions.length === 0 &&
    Object.keys(d.dailyNotes).length === 0 &&
    Object.keys(d.savedDays).length === 0
  );
}

/**
 * Pure zero-state data: NO pre-populated dummy templates.
 */
function createCleanEmptyData(): HabbiesData {
  return {
    userName: 'Kamu',
    habits: [],
    moods: {},
    resolutions: [],
    dailyNotes: {},
    savedDays: {},
  };
}

function normalizeLoadedData(parsed: Partial<HabbiesData>): HabbiesData {
  const habits: ActivityItem[] = Array.isArray(parsed.habits)
    ? parsed.habits.map((raw) => {
        const legacy = raw as Partial<ActivityItem> & { category?: string };
        const type: ActivityType =
          legacy.type === 'counter' || legacy.type === 'duration' || legacy.type === 'check'
            ? legacy.type
            : 'check';
        const rawLogs = (legacy.logs && typeof legacy.logs === 'object' ? legacy.logs : {}) as Record<
          string,
          number | boolean
        >;
        const normalizedLogs: Record<string, number> = {};
        Object.entries(rawLogs).forEach(([k, v]) => {
          const num = typeof v === 'boolean' ? (v ? 1 : 0) : Number(v || 0);
          if (num > 0) normalizedLogs[k] = num;
        });

        return {
          id: legacy.id || `act-${Math.random().toString(36).slice(2, 8)}`,
          name: legacy.name || 'Aktivitas',
          icon: legacy.icon || '✨',
          tag: legacy.tag || legacy.category || 'Umum',
          priority:
            legacy.priority === 'Tinggi' || legacy.priority === 'Santai'
              ? legacy.priority
              : 'Sedang',
          type,
          targetValue: type === 'check' ? 1 : Math.max(1, Number(legacy.targetValue || 1)),
          unit:
            legacy.unit ||
            (type === 'duration' ? 'menit' : type === 'counter' ? 'kali' : 'ceklis'),
          targetPerWeek: Math.min(7, Math.max(1, Number(legacy.targetPerWeek || 7))),
          createdAt: legacy.createdAt || getTodayKey(),
          logs: normalizedLogs,
        };
      })
    : [];

  return {
    userName: parsed.userName || 'Kamu',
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
    if (!raw) return createCleanEmptyData();
    const parsed = JSON.parse(raw) as Partial<HabbiesData>;
    if (!parsed || !Array.isArray(parsed.habits)) return createCleanEmptyData();
    return normalizeLoadedData(parsed);
  } catch {
    return createCleanEmptyData();
  }
}

export interface CreateActivityInput {
  name: string;
  icon?: string;
  tag?: string;
  priority?: ActivityPriority;
  type?: ActivityType;
  targetValue?: number;
  unit?: string;
  targetPerWeek?: number;
}

export function useHabbiesStore() {
  const [data, setData] = useState<HabbiesData>(loadInitialData);
  const [syncConfig, setSyncConfig] = useState<GoogleSheetsConfig>(loadGoogleSheetsConfig);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [syncMessage, setSyncMessage] = useState<string>('');
  const [syncLogs, setSyncLogs] = useState<SyncLogEntry[]>([]);
  const [lastLocalSavedAt, setLastLocalSavedAt] = useState<string | null>(null);

  // Permanent Local Disk DB state (`data/habbies-db.json` via Vite middleware)
  const [diskDbAvailable, setDiskDbAvailable] = useState<boolean>(false);
  const [diskDbFilePath, setDiskDbFilePath] = useState<string>('data/habbies-db.json');
  const [lastDiskSavedAt, setLastDiskSavedAt] = useState<string | null>(null);

  const hydratedRef = useRef<boolean>(false);
  const skipNextAutoSaveRef = useRef<boolean>(false);
  const diskSaveTimerRef = useRef<number | null>(null);
  const autoSyncTimerRef = useRef<number | null>(null);
  const latestChangedDateRef = useRef<string>(getTodayKey());

  const isSheetsConnected = isValidAppsScriptUrl(syncConfig.webAppUrl);

  const pushSyncLog = (entry: Omit<SyncLogEntry, 'id' | 'time'>) => {
    setSyncLogs((prev) => [
      {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        time: formatTimeHMS(),
        ...entry,
      },
      ...prev.slice(0, 24),
    ]);
  };

  // =========================================================================
  // STARTUP AUTO-LOAD: 1) Local Disk DB (`data/habbies-db.json`), 2) Google Sheets Auto-Pull
  // =========================================================================
  useEffect(() => {
    let cancelled = false;

    const hydrateOnStartup = async () => {
      let effectiveData = loadInitialData();
      let effectiveSync = loadGoogleSheetsConfig();
      let diskAvailable = false;

      // 1. Check permanent local disk file (`data/habbies-db.json`)
      const diskRes = await loadFromLocalDiskDb();
      if (cancelled) return;

      if (diskRes.available) {
        diskAvailable = true;
        setDiskDbAvailable(true);
        if (diskRes.filePath) setDiskDbFilePath(diskRes.filePath);

        if (diskRes.exists && diskRes.payload?.data) {
          const diskData = normalizeLoadedData(diskRes.payload.data);
          // Disk DB is the permanent source of truth across cache clears / browser switches
          const diskHasContent = !isDataEmpty(diskData);
          const localIsEmpty = isDataEmpty(effectiveData);

          if (diskHasContent || localIsEmpty) {
            effectiveData = diskData;
            skipNextAutoSaveRef.current = true;
            setData(diskData);
            setLastDiskSavedAt(
              diskRes.payload.savedAt
                ? formatTimeHMS(new Date(diskRes.payload.savedAt))
                : formatTimeHMS()
            );
            if (diskHasContent) {
              pushSyncLog({
                target: 'Disk Lokal',
                action: 'Auto-Load Startup',
                detail: `Memuat ${diskData.habits.length} aktivitas dari ${diskRes.filePath || 'data/habbies-db.json'}`,
                ok: true,
              });
            }
          }

          // Also restore Google Sheets sync config from disk if browser localStorage was cleared
          if (!effectiveSync.webAppUrl && diskRes.payload.syncConfig?.webAppUrl) {
            effectiveSync = {
              ...effectiveSync,
              ...diskRes.payload.syncConfig,
              webAppUrl: diskRes.payload.syncConfig.webAppUrl,
            };
            setSyncConfig(effectiveSync);
          }
        }
      }

      // 2. Auto-Pull from Google Sheets on startup if connected & enabled & local data is empty
      if (
        isValidAppsScriptUrl(effectiveSync.webAppUrl) &&
        effectiveSync.autoPullOnStart &&
        isDataEmpty(effectiveData)
      ) {
        setSyncStatus('syncing');
        setSyncMessage('Auto-Load data terakhir dari Google Drive...');
        const pullRes = await pullFromGoogleSheets(
          effectiveSync.webAppUrl,
          effectiveSync.secretToken
        );
        if (cancelled) return;

        if (pullRes.ok && pullRes.data) {
          const cloudData = normalizeLoadedData(pullRes.data);
          if (!isDataEmpty(cloudData)) {
            effectiveData = cloudData;
            skipNextAutoSaveRef.current = true;
            setData(cloudData);
            const nowWib = `${formatTimeHMS()} WIB`;
            const nextCfg: GoogleSheetsConfig = {
              ...effectiveSync,
              spreadsheetName: pullRes.spreadsheetName || effectiveSync.spreadsheetName,
              spreadsheetUrl: pullRes.spreadsheetUrl || effectiveSync.spreadsheetUrl,
              lastSyncedAt: new Date().toISOString(),
              lastSyncedWib: nowWib,
            };
            setSyncConfig(nextCfg);
            setSyncStatus('synced');
            setSyncMessage(
              `Auto-Load dari Google Drive berhasil (${cloudData.habits.length} aktivitas).`
            );
            pushSyncLog({
              target: 'Google Sheets',
              action: 'Auto-Load Startup',
              detail: `Memulihkan ${cloudData.habits.length} aktivitas dari Drive`,
              ok: true,
              latencyMs: pullRes.latencyMs,
            });
            if (diskAvailable) {
              const saved = await saveToLocalDiskDb(cloudData, nextCfg);
              if (saved.ok) setLastDiskSavedAt(formatTimeHMS());
            }
          } else {
            setSyncStatus('idle');
            setSyncMessage('');
          }
        } else {
          setSyncStatus('idle');
          setSyncMessage('');
        }
      }

      hydratedRef.current = true;
    };

    hydrateOnStartup();
    return () => {
      cancelled = true;
    };
  }, []);

  // =========================================================================
  // AUTO-SAVE: 1) Browser localStorage, 2) Permanent Local Disk (`data/habbies-db.json`)
  // =========================================================================
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      if (hydratedRef.current) {
        setLastLocalSavedAt(formatTimeHMS());
      }
    } catch {
      // ignore
    }
  }, [data]);

  useEffect(() => {
    saveGoogleSheetsConfig(syncConfig);
  }, [syncConfig]);

  // Debounced auto-save to `data/habbies-db.json` (350ms)
  useEffect(() => {
    if (!hydratedRef.current || !diskDbAvailable) return;
    if (skipNextAutoSaveRef.current) {
      skipNextAutoSaveRef.current = false;
      return;
    }

    if (diskSaveTimerRef.current) {
      window.clearTimeout(diskSaveTimerRef.current);
    }

    diskSaveTimerRef.current = window.setTimeout(async () => {
      const saved = await saveToLocalDiskDb(data, syncConfig);
      if (saved.ok) {
        setLastDiskSavedAt(formatTimeHMS());
      }
    }, 350);

    return () => {
      if (diskSaveTimerRef.current) {
        window.clearTimeout(diskSaveTimerRef.current);
      }
    };
  }, [data, syncConfig, diskDbAvailable]);

  // Real-time debounced auto-sync (1.2s) to Google Sheets when connected
  useEffect(() => {
    if (!hydratedRef.current) return;
    if (!isSheetsConnected || !syncConfig.autoSync) return;

    if (autoSyncTimerRef.current) {
      window.clearTimeout(autoSyncTimerRef.current);
    }

    const targetDate = latestChangedDateRef.current || getTodayKey();
    autoSyncTimerRef.current = window.setTimeout(async () => {
      setSyncStatus('syncing');
      const res = await pushToGoogleSheets(
        syncConfig.webAppUrl,
        syncConfig.secretToken,
        data,
        'saveDaily',
        targetDate
      );
      if (res.ok) {
        const syncedAt = res.syncedAt || new Date().toISOString();
        setSyncStatus('synced');
        setSyncMessage(`Real-time sync berhasil (${res.latencyMs ?? 0}ms).`);
        setSyncConfig((prev) => ({
          ...prev,
          spreadsheetName: res.spreadsheetName || prev.spreadsheetName,
          spreadsheetUrl: res.spreadsheetUrl || prev.spreadsheetUrl,
          lastSyncedAt: syncedAt,
          lastSyncedWib: res.syncedAtWib || `${formatTimeHMS()} WIB`,
        }));
        pushSyncLog({
          target: 'Google Sheets',
          action: 'Auto-Sync Harian',
          detail: `Tanggal ${targetDate} (${data.habits.length} aktivitas)`,
          ok: true,
          latencyMs: res.latencyMs,
        });
      } else {
        setSyncStatus('error');
        setSyncMessage(res.error || 'Auto-sync gagal.');
        pushSyncLog({
          target: 'Google Sheets',
          action: 'Auto-Sync Gagal',
          detail: res.error || 'Cek koneksi Apps Script',
          ok: false,
          latencyMs: res.latencyMs,
        });
      }
    }, 1200);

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

  const addActivity = (input: CreateActivityInput) => {
    const trimmed = input.name.trim();
    if (!trimmed) return;
    const type: ActivityType = input.type || 'check';
    const defaultUnit = type === 'duration' ? 'menit' : type === 'counter' ? 'kali' : 'ceklis';
    const newItem: ActivityItem = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmed,
      icon: input.icon?.trim() || '📌',
      tag: input.tag?.trim() || 'Umum',
      priority: input.priority || 'Sedang',
      type,
      targetValue: type === 'check' ? 1 : Math.max(1, Number(input.targetValue || 1)),
      unit: input.unit?.trim() || defaultUnit,
      targetPerWeek: Math.min(7, Math.max(1, Number(input.targetPerWeek || 7))),
      createdAt: getTodayKey(),
      logs: {},
    };
    latestChangedDateRef.current = getTodayKey();
    setData((prev) => ({ ...prev, habits: [...prev.habits, newItem] }));
  };

  const updateActivity = (
    id: string,
    updates: Partial<
      Pick<ActivityItem, 'name' | 'icon' | 'tag' | 'priority' | 'type' | 'targetValue' | 'unit' | 'targetPerWeek'>
    >
  ) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== id) return h;
        const nextType = updates.type ?? h.type;
        return {
          ...h,
          ...updates,
          name: updates.name !== undefined ? updates.name.trim() || h.name : h.name,
          tag: updates.tag !== undefined ? updates.tag.trim() || 'Umum' : h.tag,
          type: nextType,
          targetValue:
            nextType === 'check'
              ? 1
              : Math.max(1, Number(updates.targetValue ?? h.targetValue ?? 1)),
        };
      }),
    }));
  };

  const deleteActivity = (id: string) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== id),
    }));
  };

  const setActivityValueOnDate = (activityId: string, dateKey: string, nextValue: number) => {
    latestChangedDateRef.current = dateKey;
    const cleanVal = Math.max(0, Math.round(nextValue * 10) / 10);
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== activityId) return h;
        const nextLogs = { ...h.logs };
        if (cleanVal <= 0) {
          delete nextLogs[dateKey];
        } else {
          nextLogs[dateKey] = cleanVal;
        }
        return { ...h, logs: nextLogs };
      }),
    }));
  };

  const toggleActivityCheckOnDate = (activityId: string, dateKey: string) => {
    latestChangedDateRef.current = dateKey;
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== activityId) return h;
        const target = h.type === 'check' ? 1 : Math.max(1, h.targetValue || 1);
        const alreadyDone = isActivityCompletedOnDate(h, dateKey);
        const nextLogs = { ...h.logs };
        if (alreadyDone) {
          delete nextLogs[dateKey];
        } else {
          nextLogs[dateKey] = target;
        }
        return { ...h, logs: nextLogs };
      }),
    }));
  };

  const incrementActivityOnDate = (activityId: string, dateKey: string, delta: number) => {
    latestChangedDateRef.current = dateKey;
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== activityId) return h;
        const current = Number(h.logs[dateKey] || 0);
        const nextVal = Math.max(0, Math.round((current + delta) * 10) / 10);
        const nextLogs = { ...h.logs };
        if (nextVal <= 0) {
          delete nextLogs[dateKey];
        } else {
          nextLogs[dateKey] = nextVal;
        }
        return { ...h, logs: nextLogs };
      }),
    }));
  };

  const setDailyNote = (dateKey: string, note: string) => {
    latestChangedDateRef.current = dateKey;
    setData((prev) => ({
      ...prev,
      dailyNotes: {
        ...prev.dailyNotes,
        [dateKey]: note,
      },
    }));
  };

  const setMoodForDate = (dateKey: string, mood: MoodId, note: string) => {
    latestChangedDateRef.current = dateKey;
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
      id: `res-${Date.now()}`,
      title: trimmed,
      why: why.trim() || 'Target personal yang ingin dicapai.',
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

  const saveDailyProgress = async (dateKey: string) => {
    const totalHabits = data.habits.length;
    const doneCount = data.habits.filter((h) => isActivityCompletedOnDate(h, dateKey)).length;
    const pct =
      totalHabits > 0
        ? Math.round(
            (data.habits.reduce((acc, h) => acc + getActivityProgressRatio(h, dateKey), 0) /
              totalHabits) *
              100
          )
        : 0;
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

    // Immediately save to local disk database (`data/habbies-db.json`) if available
    let savedToDisk = false;
    if (diskDbAvailable) {
      const diskSave = await saveToLocalDiskDb(nextData, syncConfig);
      if (diskSave.ok) {
        savedToDisk = true;
        setLastDiskSavedAt(formatTimeHMS());
      }
    }

    if (!isSheetsConnected) {
      setSyncStatus('idle');
      setSyncMessage(
        savedToDisk
          ? `Progress ${dateKey} tersimpan permanen di ${diskDbFilePath}.`
          : `Progress ${dateKey} tersimpan di browser lokal.`
      );
      pushSyncLog({
        target: savedToDisk ? 'Disk Lokal' : 'Browser',
        action: 'Simpan Harian',
        detail: `Tanggal ${dateKey} (${doneCount}/${totalHabits} selesai · ${pct}%)`,
        ok: true,
      });
      return { ok: true, syncedToSheets: false, savedToDisk };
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
      const updatedWithSync: HabbiesData = {
        ...nextData,
        savedDays: {
          ...nextData.savedDays,
          [dateKey]: { ...nextRecord, savedAt: syncedAt, syncedToSheets: true },
        },
      };
      setData(updatedWithSync);
      const nextCfg: GoogleSheetsConfig = {
        ...syncConfig,
        spreadsheetName: res.spreadsheetName || syncConfig.spreadsheetName,
        spreadsheetUrl: res.spreadsheetUrl || syncConfig.spreadsheetUrl,
        lastSyncedAt: syncedAt,
        lastSyncedWib: res.syncedAtWib || `${formatTimeHMS()} WIB`,
      };
      setSyncConfig(nextCfg);
      if (diskDbAvailable) {
        await saveToLocalDiskDb(updatedWithSync, nextCfg);
        setLastDiskSavedAt(formatTimeHMS());
      }
      setSyncStatus('synced');
      setSyncMessage(`Progress ${dateKey} tersinkron real-time ke Google Sheets (${res.latencyMs ?? 0}ms)!`);
      pushSyncLog({
        target: 'Google Sheets',
        action: 'Simpan Harian',
        detail: `Tanggal ${dateKey} (${doneCount}/${totalHabits} selesai · ${pct}%)`,
        ok: true,
        latencyMs: res.latencyMs,
      });
      return { ok: true, syncedToSheets: true, savedToDisk };
    }

    setSyncStatus('error');
    setSyncMessage(res.error || 'Gagal sync ke Google Sheets (tersimpan aman di disk lokal).');
    pushSyncLog({
      target: 'Google Sheets',
      action: 'Simpan Harian Gagal',
      detail: res.error || 'Cek Web App URL / Token',
      ok: false,
      latencyMs: res.latencyMs,
    });
    return { ok: false, syncedToSheets: false, savedToDisk, error: res.error };
  };

  const testAndConnectSheets = async (webAppUrl: string, secretToken: string) => {
    setSyncStatus('syncing');
    setSyncMessage('Menghubungkan ke Google Drive & Sheets...');
    const res = await pingGoogleSheets(webAppUrl, secretToken);
    if (res.ok) {
      const nextCfg: GoogleSheetsConfig = {
        ...syncConfig,
        webAppUrl: webAppUrl.trim(),
        secretToken: secretToken.trim(),
        spreadsheetName: res.spreadsheetName,
        spreadsheetUrl: res.spreadsheetUrl,
      };
      setSyncConfig(nextCfg);
      if (diskDbAvailable) {
        await saveToLocalDiskDb(data, nextCfg);
      }
      setSyncStatus('synced');
      setSyncMessage(`Terhubung ke "${res.spreadsheetName || 'Google Sheets'}" (${res.latencyMs ?? 0}ms)!`);
      pushSyncLog({
        target: 'Google Sheets',
        action: 'Koneksi Berhasil',
        detail: res.spreadsheetName || 'Google Drive Spreadsheet',
        ok: true,
        latencyMs: res.latencyMs,
      });
      return { ok: true, res };
    }
    setSyncStatus('error');
    setSyncMessage(res.error || 'Koneksi gagal.');
    pushSyncLog({
      target: 'Google Sheets',
      action: 'Koneksi Gagal',
      detail: res.error || 'URL atau token tidak valid',
      ok: false,
      latencyMs: res.latencyMs,
    });
    return { ok: false, res };
  };

  const syncAllToSheets = async () => {
    if (!isSheetsConnected) {
      setSyncStatus('error');
      setSyncMessage('Masukkan Web App URL Google Apps Script terlebih dahulu.');
      return false;
    }
    setSyncStatus('syncing');
    setSyncMessage('Menyinkronkan seluruh data ke Google Sheets...');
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
        lastSyncedWib: res.syncedAtWib || `${formatTimeHMS()} WIB`,
      }));
      setData((prev) => {
        const updatedSaved = { ...prev.savedDays };
        Object.keys(updatedSaved).forEach((k) => {
          updatedSaved[k] = { ...updatedSaved[k], syncedToSheets: true };
        });
        return { ...prev, savedDays: updatedSaved };
      });
      setSyncStatus('synced');
      setSyncMessage(`Seluruh 7 tab Google Sheets diperbarui (${res.latencyMs ?? 0}ms)!`);
      pushSyncLog({
        target: 'Google Sheets',
        action: 'Push Semua Data',
        detail: `${data.habits.length} aktivitas disinkronkan`,
        ok: true,
        latencyMs: res.latencyMs,
      });
      return true;
    }
    setSyncStatus('error');
    setSyncMessage(res.error || 'Gagal menyinkronkan ke Google Sheets.');
    pushSyncLog({
      target: 'Google Sheets',
      action: 'Push Gagal',
      detail: res.error || 'Error jaringan',
      ok: false,
      latencyMs: res.latencyMs,
    });
    return false;
  };

  const pullFromSheets = async () => {
    if (!isSheetsConnected) {
      setSyncStatus('error');
      setSyncMessage('Masukkan Web App URL Google Apps Script terlebih dahulu.');
      return false;
    }
    setSyncStatus('syncing');
    setSyncMessage('Mengambil data real-time dari Google Drive...');
    const res = await pullFromGoogleSheets(syncConfig.webAppUrl, syncConfig.secretToken);
    if (res.ok && res.data) {
      const restored = normalizeLoadedData(res.data);
      setData(restored);
      const nextCfg: GoogleSheetsConfig = {
        ...syncConfig,
        spreadsheetName: res.spreadsheetName || syncConfig.spreadsheetName,
        spreadsheetUrl: res.spreadsheetUrl || syncConfig.spreadsheetUrl,
        lastSyncedAt: new Date().toISOString(),
        lastSyncedWib: `${formatTimeHMS()} WIB`,
      };
      setSyncConfig(nextCfg);
      if (diskDbAvailable) {
        await saveToLocalDiskDb(restored, nextCfg);
        setLastDiskSavedAt(formatTimeHMS());
      }
      setSyncStatus('synced');
      setSyncMessage(`Data dari Google Drive berhasil dipulihkan (${res.latencyMs ?? 0}ms)!`);
      pushSyncLog({
        target: 'Google Sheets',
        action: 'Pull dari Drive',
        detail: `Memuat ${restored.habits.length} aktivitas`,
        ok: true,
        latencyMs: res.latencyMs,
      });
      return true;
    }
    if (res.ok && !res.data) {
      setSyncStatus('idle');
      setSyncMessage('Google Sheets masih kosong. Tambahkan aktivitas dulu lalu klik Push.');
      return false;
    }
    setSyncStatus('error');
    setSyncMessage(res.error || 'Gagal mengambil data dari Google Sheets.');
    return false;
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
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
      const restored = normalizeLoadedData(parsed);
      setData(restored);
      if (diskDbAvailable) {
        saveToLocalDiskDb(restored, syncConfig).then((r) => {
          if (r.ok) setLastDiskSavedAt(formatTimeHMS());
        });
      }
      return true;
    } catch {
      return false;
    }
  };

  const exportHabitsCsv = () => {
    const days = getLastNDays(30);
    const header = ['Aktivitas', 'Tag', 'Prioritas', 'Tipe', 'Target', 'Total Selesai', ...days.map((d) => d.key)];
    const rows = data.habits.map((h) => {
      const total = Object.keys(h.logs).filter((d) => isActivityCompletedOnDate(h, d)).length;
      return [
        `"${h.name.replace(/"/g, '""')}"`,
        `"${h.tag.replace(/"/g, '""')}"`,
        h.priority,
        h.type,
        `"${h.targetValue} ${h.unit}"`,
        String(total),
        ...days.map((d) => String(h.logs[d.key] || 0)),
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

  const clearAllData = async () => {
    const empty = createCleanEmptyData();
    setData(empty);
    setSyncLogs([]);
    if (diskDbAvailable) {
      const r = await saveToLocalDiskDb(empty, syncConfig);
      if (r.ok) setLastDiskSavedAt(formatTimeHMS());
    }
    setSyncMessage('Semua data dibersihkan. Progres dimulai dari 0.');
  };

  // Real-Time Derived Analytics (strictly 0 when empty!)
  const stats = useMemo(() => {
    const todayKey = getTodayKey();
    const last7 = getLastNDays(7);
    const allCompletedDates = new Set<string>();
    let totalCheckmarks = 0;

    data.habits.forEach((h) => {
      Object.keys(h.logs).forEach((dateKey) => {
        if (isActivityCompletedOnDate(h, dateKey)) {
          totalCheckmarks += 1;
          allCompletedDates.add(dateKey);
        }
      });
    });

    let currentStreak = 0;
    if (allCompletedDates.size > 0) {
      const cursor = new Date();
      if (!allCompletedDates.has(formatDateKey(cursor))) {
        cursor.setDate(cursor.getDate() - 1);
      }
      while (allCompletedDates.has(formatDateKey(cursor))) {
        currentStreak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
    }

    const sortedDates = Array.from(allCompletedDates).sort();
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
    if (allCompletedDates.size > 0) {
      for (let i = 0; i < 7; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        if (allCompletedDates.has(formatDateKey(d))) break;
        missedDaysInRow += 1;
      }
    }

    const dailyRates = last7.map((day) => {
      if (data.habits.length === 0) {
        return { ...day, count: 0, pct: 0 };
      }
      const count = data.habits.filter((h) => isActivityCompletedOnDate(h, day.key)).length;
      const ratioSum = data.habits.reduce(
        (sum, h) => sum + getActivityProgressRatio(h, day.key),
        0
      );
      return {
        ...day,
        count,
        pct: Math.round((ratioSum / data.habits.length) * 100),
      };
    });

    const weeklyConsistencyPct =
      data.habits.length === 0
        ? 0
        : Math.round(dailyRates.reduce((acc, d) => acc + d.pct, 0) / dailyRates.length);

    const todayDoneCount = data.habits.filter((h) => isActivityCompletedOnDate(h, todayKey)).length;
    const todayPct =
      data.habits.length === 0
        ? 0
        : Math.round(
            (data.habits.reduce((acc, h) => acc + getActivityProgressRatio(h, todayKey), 0) /
              data.habits.length) *
              100
          );

    const overallStage: CatStage = getStageFromChecks(totalCheckmarks);
    const overallStagePct = Math.min(100, Math.round((totalCheckmarks / 15) * 100));

    const uniqueTags = Array.from(
      new Set(data.habits.map((h) => h.tag).filter(Boolean))
    ).sort();

    const savedHistoryList = Object.values(data.savedDays).sort((a, b) =>
      b.dateKey.localeCompare(a.dateKey)
    );

    return {
      todayKey,
      totalCheckmarks,
      currentStreak,
      bestStreak,
      missedDaysInRow,
      isKikoMelted: allCompletedDates.size > 0 && missedDaysInRow >= 3,
      weeklyConsistencyPct,
      todayDoneCount,
      todayPct,
      dailyRates,
      overallStage,
      overallStagePct,
      uniqueTags,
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
    syncLogs,
    lastLocalSavedAt,
    diskDbAvailable,
    diskDbFilePath,
    lastDiskSavedAt,
    isSheetsConnected,
    setUserName,
    addActivity,
    updateActivity,
    deleteActivity,
    setActivityValueOnDate,
    toggleActivityCheckOnDate,
    incrementActivityOnDate,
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
    clearAllData,
  };
}
