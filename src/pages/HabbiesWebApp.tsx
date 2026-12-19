import React, { useEffect, useState } from 'react';
import {
  CalendarHeart,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cloud,
  CloudOff,
  Edit3,
  FileSpreadsheet,
  Flame,
  Github,
  Hash,
  History,
  LayoutDashboard,
  ListChecks,
  Minus,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Save,
  Search,
  Sparkles,
  Target,
  Timer,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import {
  CatStage,
  MoodId,
  SITE_CONFIG,
  getMoodInfo,
  getStageFromChecks,
  getStageInfo,
} from '../config/siteConfig';
import { KikoCatRig, KikoMoodSticker } from '../components/cat/KikoCatRig';
import { GoogleSheetsSyncPanel } from '../components/sync/GoogleSheetsSyncPanel';
import {
  ActivityPriority,
  ActivityType,
  formatDateKey,
  formatIndonesianDate,
  formatTimeHMS,
  getActivityProgressRatio,
  getLastNDays,
  isActivityCompletedOnDate,
  shiftDateKey,
  useHabbiesStore,
} from '../hooks/useHabbiesStore';

type AppTab = 'daily' | 'matrix' | 'mood' | 'resolutions' | 'gallery' | 'sync';

const EMOJI_PRESETS = ['📌', '💧', '🏃', '📖', '💻', '🌙', '🧘', '🥗', '💰', '✍️', '🎯', '🎸'];
const PRIORITIES: ActivityPriority[] = ['Tinggi', 'Sedang', 'Santai'];
const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

const PRIORITY_STYLE: Record<ActivityPriority, string> = {
  Tinggi: 'bg-tangerine-soft text-tangerine-deep border-ink',
  Sedang: 'bg-butter-soft text-ink border-ink',
  Santai: 'bg-cobalt-soft text-cobalt border-ink',
};

export const HabbiesWebApp: React.FC = () => {
  const {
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
  } = useHabbiesStore();

  const [activeTab, setActiveTab] = useState<AppTab>('daily');
  const [editingName, setEditingName] = useState(false);

  // Live real-time clock ticking every second
  const [liveClock, setLiveClock] = useState(() => formatTimeHMS());
  useEffect(() => {
    const id = window.setInterval(() => setLiveClock(formatTimeHMS()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Selected date for Daily View
  const [activeDateKey, setActiveDateKey] = useState(stats.todayKey);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Notion-Style Inline Activity Creator
  const [showAdvancedNew, setShowAdvancedNew] = useState(false);
  const [newName, setNewName] = useState('');
  const [newIcon, setNewIcon] = useState('📌');
  const [newTag, setNewTag] = useState('');
  const [newPriority, setNewPriority] = useState<ActivityPriority>('Sedang');
  const [newType, setNewType] = useState<ActivityType>('check');
  const [newTargetVal, setNewTargetVal] = useState<number>(30);
  const [newUnit, setNewUnit] = useState('menit');
  const [newTargetWeek, setNewTargetWeek] = useState<number>(7);

  // Notion-Style Filter Bar
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTag, setFilterTag] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<'all' | 'todo' | 'done'>('all');

  // Inline Edit Activity state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editTag, setEditTag] = useState('');
  const [editPriority, setEditPriority] = useState<ActivityPriority>('Sedang');
  const [editTargetVal, setEditTargetVal] = useState<number>(1);
  const [editUnit, setEditUnit] = useState('');

  // Live Stopwatch for 'duration' activities
  const [runningTimer, setRunningTimer] = useState<{
    activityId: string;
    dateKey: string;
    elapsedSec: number;
  } | null>(null);

  useEffect(() => {
    if (!runningTimer) return;
    const id = window.setInterval(() => {
      setRunningTimer((prev) => (prev ? { ...prev, elapsedSec: prev.elapsedSec + 1 } : null));
    }, 1000);
    return () => window.clearInterval(id);
  }, [runningTimer !== null]);

  const handleToggleStopwatch = (activityId: string, dateKey: string) => {
    if (runningTimer && runningTimer.activityId === activityId && runningTimer.dateKey === dateKey) {
      // Stop and commit elapsed minutes (minimum 1 min if >= 15s, or exact 0.5 min precision)
      const mins = Math.max(0.5, Math.round((runningTimer.elapsedSec / 60) * 10) / 10);
      incrementActivityOnDate(activityId, dateKey, mins);
      setRunningTimer(null);
    } else {
      // Commit any previously running timer first
      if (runningTimer && runningTimer.elapsedSec >= 10) {
        const mins = Math.max(0.5, Math.round((runningTimer.elapsedSec / 60) * 10) / 10);
        incrementActivityOnDate(runningTimer.activityId, runningTimer.dateKey, mins);
      }
      setRunningTimer({ activityId, dateKey, elapsedSec: 0 });
    }
  };

  // Matrix range
  const [matrixRange, setMatrixRange] = useState<7 | 14>(7);

  // Mood Calendar state
  const [calMonth, setCalMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedMoodDate, setSelectedMoodDate] = useState(stats.todayKey);
  const selectedMoodEntry = data.moods[selectedMoodDate];
  const [draftMood, setDraftMood] = useState<MoodId>(selectedMoodEntry?.mood ?? 'senang');
  const [draftNote, setDraftNote] = useState<string>(selectedMoodEntry?.note ?? '');
  const [moodSavedToast, setMoodSavedToast] = useState(false);

  // Resolutions form state
  const [newResTitle, setNewResTitle] = useState('');
  const [newResWhy, setNewResWhy] = useState('');

  const matrixDays = getLastNDays(matrixRange, stats.todayKey);
  const overallStageInfo = getStageInfo(stats.overallStage);

  // Selected date derived real-time progress
  const activeDayDoneCount = data.habits.filter((h) =>
    isActivityCompletedOnDate(h, activeDateKey)
  ).length;
  const activeDayPct =
    data.habits.length === 0
      ? 0
      : Math.round(
          (data.habits.reduce((acc, h) => acc + getActivityProgressRatio(h, activeDateKey), 0) /
            data.habits.length) *
            100
        );
  const activeDayMood = data.moods[activeDateKey]?.mood;
  const activeDayNote = data.dailyNotes[activeDateKey] ?? '';
  const activeDaySaveRecord = data.savedDays[activeDateKey];

  // Filtered daily activities
  const filteredActivities = data.habits.filter((h) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (!h.name.toLowerCase().includes(q) && !h.tag.toLowerCase().includes(q)) return false;
    }
    if (filterTag !== 'ALL' && h.tag !== filterTag) return false;
    const completed = isActivityCompletedOnDate(h, activeDateKey);
    if (filterStatus === 'done' && !completed) return false;
    if (filterStatus === 'todo' && completed) return false;
    return true;
  });

  const handleSelectNewType = (t: ActivityType) => {
    setNewType(t);
    if (t === 'duration') {
      setNewTargetVal(30);
      setNewUnit('menit');
    } else if (t === 'counter') {
      setNewTargetVal(10);
      setNewUnit('kali');
    } else {
      setNewTargetVal(1);
      setNewUnit('ceklis');
    }
  };

  const handleQuickAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addActivity({
      name: newName,
      icon: newIcon,
      tag: newTag.trim() || 'Umum',
      priority: newPriority,
      type: newType,
      targetValue: newType === 'check' ? 1 : Math.max(1, Number(newTargetVal) || 1),
      unit: newType === 'check' ? 'ceklis' : newUnit.trim() || (newType === 'duration' ? 'menit' : 'kali'),
      targetPerWeek: newTargetWeek,
    });
    setNewName('');
  };

  const startInlineEdit = (h: (typeof data.habits)[number]) => {
    setEditingId(h.id);
    setEditName(h.name);
    setEditTag(h.tag);
    setEditPriority(h.priority);
    setEditTargetVal(h.targetValue);
    setEditUnit(h.unit);
  };

  const commitInlineEdit = (id: string) => {
    updateActivity(id, {
      name: editName,
      tag: editTag,
      priority: editPriority,
      targetValue: editTargetVal,
      unit: editUnit,
    });
    setEditingId(null);
  };

  const handleSaveDailyClick = async () => {
    const result = await saveDailyProgress(activeDateKey);
    if (result.syncedToSheets) {
      setSaveToast(`✓ Progress ${activeDateKey} tersimpan permanen di Disk & Google Sheets!`);
    } else if (result.ok && result.savedToDisk) {
      setSaveToast(`✓ Progress ${activeDateKey} tersimpan permanen di ${diskDbFilePath}.`);
    } else if (result.ok) {
      setSaveToast(`✓ Progress ${activeDateKey} tersimpan di browser lokal.`);
    } else {
      setSaveToast(`⚠️ Tersimpan lokal, gagal sync Sheets: ${result.error || 'cek koneksi'}`);
    }
    setTimeout(() => setSaveToast(null), 3500);
  };

  const handleSelectMoodDate = (dateKey: string) => {
    setSelectedMoodDate(dateKey);
    const entry = data.moods[dateKey];
    setDraftMood(entry?.mood ?? 'senang');
    setDraftNote(entry?.note ?? '');
  };

  const handleSaveMood = (e: React.FormEvent) => {
    e.preventDefault();
    setMoodForDate(selectedMoodDate, draftMood, draftNote);
    setMoodSavedToast(true);
    setTimeout(() => setMoodSavedToast(false), 2000);
  };

  const handleCreateResolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResTitle.trim()) return;
    addResolution(newResTitle, newResWhy);
    setNewResTitle('');
    setNewResWhy('');
  };

  const formatTimerMMSS = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const year = calMonth.getFullYear();
  const month = calMonth.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = calMonth.toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric',
  });

  const navTabs: { id: AppTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'daily', label: 'Daily Workspace', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'matrix', label: 'Matriks Aktivitas', icon: <ListChecks className="w-4 h-4" /> },
    { id: 'mood', label: 'Kalender Mood', icon: <CalendarHeart className="w-4 h-4" /> },
    { id: 'resolutions', label: 'Resolusi 2027', icon: <Target className="w-4 h-4" /> },
    { id: 'gallery', label: 'Galeri Kiko', icon: <Sparkles className="w-4 h-4" /> },
    {
      id: 'sync',
      label: 'Google Drive Sync',
      icon: <FileSpreadsheet className="w-4 h-4" />,
      badge: isSheetsConnected ? 'LIVE' : 'SETUP',
    },
  ];

  return (
    <div className="min-h-screen bg-notebook-grid text-ink flex flex-col">
      {/* Clean Notion-Inspired Top Header with Live Real-Time Clock & Sync Indicator */}
      <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-md border-b-[2.5px] border-ink px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <KikoMoodSticker mood={activeDayMood || 'senang'} size={38} />
            <div className="leading-none">
              <div className="font-display font-extrabold text-lg sm:text-xl text-ink flex items-center gap-2">
                <span>{SITE_CONFIG.brand.name}</span>
                <span className="font-mono text-[10px] bg-butter border-2 border-ink px-1.5 py-0.5 rounded-md">
                  WORKSPACE
                </span>
              </div>
              <div className="font-mono text-[10px] font-bold text-slateink mt-1 flex items-center gap-1.5 flex-wrap">
                <Clock className="w-3 h-3 text-cobalt" />
                <span>{liveClock}</span>
                <span>·</span>
                <span>{data.habits.length} aktivitas</span>
                {diskDbAvailable && (
                  <>
                    <span>·</span>
                    <span className="text-matcha-deep">
                      💾 Disk DB{lastDiskSavedAt ? ` ${lastDiskSavedAt}` : ' aktif'}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Real-Time Google Drive Sync Status Pill */}
            <button
              type="button"
              onClick={() => setActiveTab('sync')}
              className={`px-3 py-1.5 rounded-xl border-2 border-ink font-mono text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
                syncStatus === 'error'
                  ? 'bg-tangerine-soft text-tangerine-deep'
                  : isSheetsConnected
                  ? 'bg-matcha-soft text-ink shadow-[2px_2px_0_#16192C]'
                  : 'bg-white text-slateink hover:bg-butter-soft'
              }`}
            >
              {syncStatus === 'syncing' ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-cobalt" />
              ) : isSheetsConnected ? (
                <Cloud className="w-3.5 h-3.5 text-matcha-deep" />
              ) : (
                <CloudOff className="w-3.5 h-3.5 text-tangerine" />
              )}
              <span className="hidden sm:inline">
                {syncStatus === 'syncing'
                  ? 'Syncing Drive...'
                  : isSheetsConnected
                  ? `Drive Live${syncConfig.lastSyncedWib ? ` · ${syncConfig.lastSyncedWib.slice(11, 19)}` : ''}`
                  : 'Connect Google Sheets'}
              </span>
            </button>

            {/* Immediate Save Progress Button */}
            <button
              type="button"
              onClick={handleSaveDailyClick}
              disabled={syncStatus === 'syncing'}
              className="pop-btn pop-btn-matcha px-3.5 py-1.5 text-xs sm:text-sm inline-flex items-center gap-1.5 disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Progress</span>
            </button>
          </div>
        </div>

        {/* Clean Tab Bar */}
        <div className="max-w-7xl mx-auto mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
          {navTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-xl font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 border-2 transition-all ${
                  active
                    ? 'bg-butter text-ink border-ink shadow-[3px_3px_0_#16192C]'
                    : 'bg-white text-slateink border-ink/20 hover:border-ink hover:text-ink'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`font-mono text-[9px] px-1.5 py-0.5 rounded border border-ink ${
                      tab.badge === 'LIVE' ? 'bg-matcha text-white' : 'bg-tangerine text-white'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Toast Feedback */}
      {saveToast && (
        <div className="max-w-7xl mx-auto w-full px-4 pt-4">
          <div className="sticker-card-sm bg-matcha-soft px-4 py-2.5 flex items-center justify-between text-xs sm:text-sm font-extrabold text-ink">
            <span>{saveToast}</span>
            <button
              type="button"
              onClick={() => setSaveToast(null)}
              aria-label="Tutup notifikasi"
              className="p-1 hover:bg-white rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto w-full px-4 pt-6 pb-16 flex-1">
        {/* ===================================================================
         * TAB 1: CLEAN NOTION-STYLE DAILY WORKSPACE
         * =================================================================== */}
        {activeTab === 'daily' && (
          <div className="space-y-6">
            {/* Clean Page Header + Date Navigator */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
                    Aktivitas Harian
                  </h1>
                  {editingName ? (
                    <input
                      type="text"
                      value={data.userName}
                      onChange={(e) => setUserName(e.target.value)}
                      onBlur={() => setEditingName(false)}
                      onKeyDown={(e) => e.key === 'Enter' && setEditingName(false)}
                      autoFocus
                      className="font-display font-extrabold text-2xl sm:text-3xl text-cobalt bg-butter-soft border-2 border-ink rounded-xl px-2.5 py-0.5 focus:outline-none w-44"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEditingName(true)}
                      title="Klik untuk ganti nama workspace"
                      className="font-display font-extrabold text-2xl sm:text-3xl bg-butter border-2 border-ink px-2.5 py-0.5 rounded-xl hover:-rotate-1 transition-transform"
                    >
                      {data.userName}
                    </button>
                  )}
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slateink mt-1.5 capitalize">
                  {formatIndonesianDate(activeDateKey)} ·{' '}
                  {lastDiskSavedAt ? (
                    <span className="font-mono text-xs text-matcha-deep">
                      Tersimpan di {diskDbFilePath} ({lastDiskSavedAt})
                    </span>
                  ) : lastLocalSavedAt ? (
                    <span className="font-mono text-xs text-ink">
                      Auto-saved lokal {lastLocalSavedAt}
                    </span>
                  ) : (
                    <span className="font-mono text-xs">Mulai bersih dari 0</span>
                  )}
                </p>
              </div>

              {/* Clean Date Switcher */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-label="Hari sebelumnya"
                  onClick={() => setActiveDateKey(shiftDateKey(activeDateKey, -1))}
                  className="w-9 h-9 rounded-xl bg-white border-2 border-ink flex items-center justify-center hover:bg-butter"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <input
                  type="date"
                  aria-label="Pilih tanggal"
                  value={activeDateKey}
                  onChange={(e) => e.target.value && setActiveDateKey(e.target.value)}
                  className="rounded-xl border-2 border-ink bg-white px-3 py-1.5 font-mono text-xs sm:text-sm font-bold text-ink focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Hari berikutnya"
                  onClick={() => setActiveDateKey(shiftDateKey(activeDateKey, 1))}
                  className="w-9 h-9 rounded-xl bg-white border-2 border-ink flex items-center justify-center hover:bg-butter"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                {activeDateKey !== stats.todayKey && (
                  <button
                    type="button"
                    onClick={() => setActiveDateKey(stats.todayKey)}
                    className="pop-btn pop-btn-cobalt px-3 py-1.5 text-xs"
                  >
                    Hari Ini
                  </button>
                )}
              </div>
            </div>

            {/* 4 Clean Real-Time Metrics (Starts genuinely at 0!) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="sticker-card-sm p-4 bg-white flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] font-bold text-slateink uppercase">
                    Progres Tanggal Ini
                  </div>
                  <div className="font-mono font-bold text-2xl text-ink mt-0.5">
                    {activeDayPct}%
                  </div>
                  <div className="text-[11px] font-bold text-slateink">
                    {activeDayDoneCount}/{data.habits.length} selesai
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-matcha-soft border-2 border-ink flex items-center justify-center text-matcha-deep">
                  <Check className="w-5 h-5 stroke-[3]" />
                </div>
              </div>

              <div className="sticker-card-sm p-4 bg-white flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] font-bold text-slateink uppercase">
                    Streak Aktif
                  </div>
                  <div className="font-mono font-bold text-2xl text-ink mt-0.5">
                    {stats.currentStreak} hari
                  </div>
                  <div className="text-[11px] font-bold text-slateink">
                    Best: {stats.bestStreak} hari
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-tangerine-soft border-2 border-ink flex items-center justify-center text-tangerine-deep">
                  <Flame className="w-5 h-5" />
                </div>
              </div>

              <div className="sticker-card-sm p-4 bg-white flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] font-bold text-slateink uppercase">
                    Total Selesai
                  </div>
                  <div className="font-mono font-bold text-2xl text-ink mt-0.5">
                    {stats.totalCheckmarks}
                  </div>
                  <div className="text-[11px] font-bold text-slateink">
                    Semua hari
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-butter-soft border-2 border-ink flex items-center justify-center text-ink">
                  <Trophy className="w-5 h-5" />
                </div>
              </div>

              <div className="sticker-card-sm p-4 bg-white flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] font-bold text-slateink uppercase">
                    Rata-rata 7 Hari
                  </div>
                  <div className="font-mono font-bold text-2xl text-ink mt-0.5">
                    {stats.weeklyConsistencyPct}%
                  </div>
                  <div className="text-[11px] font-bold text-slateink">
                    {overallStageInfo.badge} Kiko
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-cobalt-soft border-2 border-ink flex items-center justify-center text-cobalt">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Main 12-Col Notion Workspace */}
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Left 8 Cols: Notion-Style Activity Database + Quick Add + Daily Save */}
              <div className="lg:col-span-8 space-y-5">
                <div className="sticker-card bg-white overflow-hidden">
                  {/* Top Progress Strip + Notion Filter Controls */}
                  <div className="p-4 sm:p-5 border-b-2 border-ink/15 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-ink">
                        DATABASE AKTIVITAS · {activeDateKey}
                      </span>
                      <span className="font-mono text-xs font-bold text-matcha-deep">
                        {activeDayPct}% REAL-TIME
                      </span>
                    </div>

                    <div className="h-2.5 rounded-full bg-paper border border-ink overflow-hidden">
                      <div
                        className="h-full bg-matcha transition-all duration-300"
                        style={{ width: `${activeDayPct}%` }}
                      />
                    </div>

                    {/* Filter Bar (Only shown when user has activities) */}
                    {data.habits.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <div className="relative flex-1 min-w-[160px]">
                          <Search className="w-3.5 h-3.5 text-slateink absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari aktivitas atau tag..."
                            className="w-full pl-8 pr-3 py-1.5 rounded-xl border-2 border-ink/25 bg-paper text-xs font-bold text-ink focus:outline-none focus:border-ink"
                          />
                        </div>

                        <select
                          aria-label="Filter tag"
                          value={filterTag}
                          onChange={(e) => setFilterTag(e.target.value)}
                          className="rounded-xl border-2 border-ink/25 bg-paper px-2.5 py-1.5 text-xs font-bold text-ink focus:outline-none focus:border-ink"
                        >
                          <option value="ALL">Semua Tag</option>
                          {stats.uniqueTags.map((t) => (
                            <option key={t} value={t}>
                              #{t}
                            </option>
                          ))}
                        </select>

                        <div className="inline-flex rounded-xl border-2 border-ink/25 overflow-hidden bg-paper text-[11px] font-bold">
                          {(
                            [
                              { id: 'all', label: 'Semua' },
                              { id: 'todo', label: 'Belum' },
                              { id: 'done', label: 'Selesai' },
                            ] as const
                          ).map((st) => (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => setFilterStatus(st.id)}
                              className={`px-2.5 py-1 ${
                                filterStatus === st.id ? 'bg-ink text-white' : 'text-slateink'
                              }`}
                            >
                              {st.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Clean Empty State (Zero-State) OR Activity Rows */}
                  {data.habits.length === 0 ? (
                    <div className="p-8 sm:p-10 text-center bg-paper/45">
                      <div className="inline-block p-3 rounded-3xl bg-butter-soft border-2 border-ink mb-3">
                        <KikoCatRig stage={1} size={110} />
                      </div>
                      <h2 className="font-display font-extrabold text-xl sm:text-2xl text-ink">
                        Mulai bersih dari 0 — buat aktivitasmu sendiri
                      </h2>
                      <p className="mt-1.5 text-xs sm:text-sm font-semibold text-slateink max-w-md mx-auto">
                        Tidak ada template paksaan. Ketik aktivitas apa saja di form bawah (Checklist,
                        Target Angka, atau Durasi Timer) dan langsung catat progres harianmu!
                      </p>
                    </div>
                  ) : filteredActivities.length === 0 ? (
                    <div className="p-8 text-center text-sm font-bold text-slateink">
                      Tidak ada aktivitas yang cocok dengan filter saat ini.
                    </div>
                  ) : (
                    <div className="divide-y-2 divide-ink/10">
                      {filteredActivities.map((item) => {
                        const val = Number(item.logs[activeDateKey] || 0);
                        const completed = isActivityCompletedOnDate(item, activeDateKey);
                        const ratio = getActivityProgressRatio(item, activeDateKey);
                        const isEditing = editingId === item.id;
                        const isTimingThis =
                          runningTimer?.activityId === item.id &&
                          runningTimer?.dateKey === activeDateKey;

                        return (
                          <div
                            key={item.id}
                            className={`px-4 sm:px-5 py-3.5 transition-colors ${
                              completed ? 'bg-matcha-soft/45' : 'bg-white hover:bg-paper/60'
                            }`}
                          >
                            {isEditing ? (
                              <div className="space-y-2.5">
                                <div className="grid sm:grid-cols-12 gap-2">
                                  <input
                                    type="text"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="sm:col-span-6 rounded-xl border-2 border-ink px-3 py-1.5 text-sm font-bold"
                                  />
                                  <input
                                    type="text"
                                    value={editTag}
                                    onChange={(e) => setEditTag(e.target.value)}
                                    placeholder="Tag bebas..."
                                    className="sm:col-span-3 rounded-xl border-2 border-ink px-3 py-1.5 text-xs font-bold"
                                  />
                                  <select
                                    value={editPriority}
                                    onChange={(e) => setEditPriority(e.target.value as ActivityPriority)}
                                    className="sm:col-span-3 rounded-xl border-2 border-ink px-2.5 py-1.5 text-xs font-bold"
                                  >
                                    {PRIORITIES.map((p) => (
                                      <option key={p} value={p}>{p}</option>
                                    ))}
                                  </select>
                                </div>
                                {item.type !== 'check' && (
                                  <div className="flex items-center gap-2 text-xs font-bold">
                                    <span>Target:</span>
                                    <input
                                      type="number"
                                      min={1}
                                      value={editTargetVal}
                                      onChange={(e) => setEditTargetVal(Number(e.target.value))}
                                      className="w-20 rounded-lg border-2 border-ink px-2 py-1"
                                    />
                                    <input
                                      type="text"
                                      value={editUnit}
                                      onChange={(e) => setEditUnit(e.target.value)}
                                      className="w-28 rounded-lg border-2 border-ink px-2 py-1"
                                    />
                                  </div>
                                )}
                                <div className="flex gap-2">
                                  <button
                                    type="button"
                                    onClick={() => commitInlineEdit(item.id)}
                                    className="pop-btn pop-btn-matcha px-3 py-1 text-xs"
                                  >
                                    Simpan
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingId(null)}
                                    className="pop-btn pop-btn-white px-3 py-1 text-xs"
                                  >
                                    Batal
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                {/* Left: Checkbox + Name + Notion Property Pills */}
                                <div className="flex items-start gap-3 min-w-0">
                                  <button
                                    type="button"
                                    aria-label={`Tandai ${item.name}`}
                                    onClick={() => toggleActivityCheckOnDate(item.id, activeDateKey)}
                                    className={`mt-0.5 w-6 h-6 rounded-lg border-2 border-ink flex items-center justify-center shrink-0 transition-all ${
                                      completed
                                        ? 'bg-matcha text-white shadow-[2px_2px_0_#16192C]'
                                        : 'bg-white text-transparent hover:bg-butter-soft'
                                    }`}
                                  >
                                    <Check className="w-4 h-4 stroke-[3.5]" />
                                  </button>

                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <span className="text-base">{item.icon}</span>
                                      <span
                                        className={`font-bold text-sm sm:text-base ${
                                          completed ? 'line-through text-slateink' : 'text-ink'
                                        }`}
                                      >
                                        {item.name}
                                      </span>
                                    </div>

                                    <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                                      <span className="font-mono text-[10px] font-bold bg-paper border border-ink/40 px-2 py-0.5 rounded-md text-ink">
                                        #{item.tag}
                                      </span>
                                      <span
                                        className={`font-mono text-[10px] font-bold border px-2 py-0.5 rounded-md ${PRIORITY_STYLE[item.priority]}`}
                                      >
                                        {item.priority}
                                      </span>
                                      {item.type !== 'check' && (
                                        <span className="font-mono text-[10px] font-bold text-slateink">
                                          Target: {item.targetValue} {item.unit} ({Math.round(ratio * 100)}%)
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                {/* Right: Interactive Value / Timer Controls + Edit/Delete */}
                                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                                  {item.type === 'counter' && (
                                    <div className="inline-flex items-center gap-1 bg-paper border-2 border-ink rounded-xl p-1">
                                      <button
                                        type="button"
                                        aria-label="Kurangi"
                                        onClick={() => incrementActivityOnDate(item.id, activeDateKey, -1)}
                                        className="w-6 h-6 rounded-lg bg-white border border-ink flex items-center justify-center hover:bg-butter"
                                      >
                                        <Minus className="w-3.5 h-3.5" />
                                      </button>
                                      <input
                                        type="number"
                                        min={0}
                                        value={val}
                                        onChange={(e) =>
                                          setActivityValueOnDate(
                                            item.id,
                                            activeDateKey,
                                            Number(e.target.value)
                                          )
                                        }
                                        className="w-12 text-center font-mono text-xs font-bold bg-transparent focus:outline-none"
                                      />
                                      <span className="font-mono text-[10px] text-slateink pr-1">
                                        /{item.targetValue}
                                      </span>
                                      <button
                                        type="button"
                                        aria-label="Tambah"
                                        onClick={() => incrementActivityOnDate(item.id, activeDateKey, 1)}
                                        className="w-6 h-6 rounded-lg bg-matcha text-white border border-ink flex items-center justify-center"
                                      >
                                        <Plus className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  )}

                                  {item.type === 'duration' && (
                                    <div className="inline-flex items-center gap-1.5 bg-paper border-2 border-ink rounded-xl px-2 py-1">
                                      <button
                                        type="button"
                                        onClick={() => handleToggleStopwatch(item.id, activeDateKey)}
                                        className={`px-2 py-1 rounded-lg border border-ink font-mono text-[11px] font-bold inline-flex items-center gap-1 ${
                                          isTimingThis
                                            ? 'bg-tangerine text-white'
                                            : 'bg-cobalt text-white'
                                        }`}
                                      >
                                        {isTimingThis ? (
                                          <>
                                            <Pause className="w-3 h-3" />
                                            <span>{formatTimerMMSS(runningTimer.elapsedSec)}</span>
                                          </>
                                        ) : (
                                          <>
                                            <Play className="w-3 h-3" />
                                            <span>Timer</span>
                                          </>
                                        )}
                                      </button>
                                      <span className="font-mono text-xs font-bold text-ink">
                                        {val}/{item.targetValue}m
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => incrementActivityOnDate(item.id, activeDateKey, 15)}
                                        className="px-1.5 py-0.5 rounded-md bg-white border border-ink font-mono text-[10px] font-bold hover:bg-butter"
                                      >
                                        +15m
                                      </button>
                                    </div>
                                  )}

                                  <button
                                    type="button"
                                    onClick={() => startInlineEdit(item)}
                                    aria-label={`Edit ${item.name}`}
                                    className="p-1.5 rounded-lg text-slateink hover:text-cobalt hover:bg-cobalt-soft"
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => deleteActivity(item.id)}
                                    aria-label={`Hapus ${item.name}`}
                                    className="p-1.5 rounded-lg text-slateink hover:text-tangerine-deep hover:bg-tangerine-soft"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Notion-Style "+ Tambah Aktivitas" Footer Form inside the Database Card */}
                  <form
                    onSubmit={handleQuickAddActivity}
                    className="p-4 sm:p-5 bg-paper border-t-2 border-ink space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        onFocus={() => setShowAdvancedNew(true)}
                        placeholder="+ Ketik aktivitas baru apa saja (misal: Kerjakan Skripsi, Gym, Baca 20 hal)..."
                        className="flex-1 rounded-xl border-2 border-ink bg-white px-3.5 py-2.5 text-sm font-bold text-ink focus:outline-none focus:bg-butter-soft"
                      />
                      <button
                        type="submit"
                        className="pop-btn pop-btn-tangerine px-5 py-2.5 text-sm inline-flex items-center justify-center gap-1.5 shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Tambah Aktivitas</span>
                      </button>
                    </div>

                    {/* Notion Property Selector Bar */}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {/* Activity Type Pills */}
                      <div className="inline-flex rounded-xl border-2 border-ink overflow-hidden bg-white font-bold">
                        <button
                          type="button"
                          onClick={() => handleSelectNewType('check')}
                          className={`px-2.5 py-1.5 inline-flex items-center gap-1 ${
                            newType === 'check' ? 'bg-ink text-butter' : 'text-ink hover:bg-paper'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" /> Checklist
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectNewType('counter')}
                          className={`px-2.5 py-1.5 inline-flex items-center gap-1 border-x-2 border-ink ${
                            newType === 'counter' ? 'bg-ink text-butter' : 'text-ink hover:bg-paper'
                          }`}
                        >
                          <Hash className="w-3.5 h-3.5" /> Target Angka
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectNewType('duration')}
                          className={`px-2.5 py-1.5 inline-flex items-center gap-1 ${
                            newType === 'duration' ? 'bg-ink text-butter' : 'text-ink hover:bg-paper'
                          }`}
                        >
                          <Timer className="w-3.5 h-3.5" /> Durasi Timer
                        </button>
                      </div>

                      {/* Free Custom Tag Input */}
                      <input
                        type="text"
                        list="habbies-custom-tags"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        placeholder="Tag bebas (mis. Kerja, Gym)"
                        className="w-44 rounded-xl border-2 border-ink bg-white px-2.5 py-1.5 text-xs font-bold text-ink focus:outline-none"
                      />
                      <datalist id="habbies-custom-tags">
                        {stats.uniqueTags.map((t) => (
                          <option key={t} value={t} />
                        ))}
                      </datalist>

                      {/* Priority Select */}
                      <select
                        aria-label="Prioritas"
                        value={newPriority}
                        onChange={(e) => setNewPriority(e.target.value as ActivityPriority)}
                        className="rounded-xl border-2 border-ink bg-white px-2.5 py-1.5 text-xs font-bold text-ink"
                      >
                        {PRIORITIES.map((p) => (
                          <option key={p} value={p}>
                            Prioritas: {p}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => setShowAdvancedNew((v) => !v)}
                        className="font-mono text-[11px] font-bold text-cobalt hover:underline ml-auto"
                      >
                        {showAdvancedNew ? 'Sembunyikan opsi' : 'Ikon & Target'}
                      </button>
                    </div>

                    {/* Expanded Target / Unit / Icon Controls */}
                    {(showAdvancedNew || newType !== 'check') && (
                      <div className="pt-2 border-t border-dashed border-ink/20 flex flex-wrap items-center gap-3 text-xs font-bold">
                        {newType !== 'check' && (
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[11px] text-slateink">TARGET:</span>
                            <input
                              type="number"
                              min={1}
                              value={newTargetVal}
                              onChange={(e) => setNewTargetVal(Number(e.target.value))}
                              className="w-20 rounded-lg border-2 border-ink bg-white px-2 py-1 font-mono"
                            />
                            <input
                              type="text"
                              value={newUnit}
                              onChange={(e) => setNewUnit(e.target.value)}
                              placeholder="satuan"
                              className="w-24 rounded-lg border-2 border-ink bg-white px-2 py-1"
                            />
                          </div>
                        )}

                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[11px] text-slateink">MINGGUAN:</span>
                          <select
                            value={newTargetWeek}
                            onChange={(e) => setNewTargetWeek(Number(e.target.value))}
                            className="rounded-lg border-2 border-ink bg-white px-2 py-1"
                          >
                            {[7, 6, 5, 4, 3, 2, 1].map((n) => (
                              <option key={n} value={n}>{n}x/mgg</option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-center gap-1 flex-wrap">
                          {EMOJI_PRESETS.map((em) => (
                            <button
                              key={em}
                              type="button"
                              onClick={() => setNewIcon(em)}
                              className={`w-7 h-7 rounded-lg border text-sm flex items-center justify-center ${
                                newIcon === em
                                  ? 'bg-butter border-ink border-2'
                                  : 'bg-white border-ink/20'
                              }`}
                            >
                              {em}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </form>
                </div>

                {/* Daily Note + Mood + Save to Google Sheets Card */}
                <div className="sticker-card p-5 bg-white space-y-4">
                  <div className="grid sm:grid-cols-12 gap-4 items-start">
                    <div className="sm:col-span-7">
                      <label className="block font-mono text-[11px] font-bold text-slateink mb-1">
                        CATATAN PROGRES HARIAN ({activeDateKey})
                      </label>
                      <textarea
                        rows={2}
                        value={activeDayNote}
                        onChange={(e) => setDailyNote(activeDateKey, e.target.value)}
                        placeholder="Tulis ringkasan atau refleksi hari ini (ikut tersimpan ke Google Sheets)..."
                        className="w-full rounded-xl border-2 border-ink bg-paper px-3.5 py-2 text-sm font-semibold text-ink focus:outline-none focus:bg-butter-soft"
                      />
                    </div>
                    <div className="sm:col-span-5">
                      <div className="font-mono text-[11px] font-bold text-slateink mb-1.5">
                        MOOD HARI INI ({activeDayMood ? getMoodInfo(activeDayMood).label : 'Belum dipilih'})
                      </div>
                      <div className="grid grid-cols-5 gap-1">
                        {SITE_CONFIG.moods.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() =>
                              setMoodForDate(
                                activeDateKey,
                                m.id,
                                data.moods[activeDateKey]?.note || activeDayNote
                              )
                            }
                            className={`flex flex-col items-center p-1 rounded-xl border-2 transition-all ${
                              activeDayMood === m.id
                                ? 'bg-butter-soft border-ink shadow-[2px_2px_0_#16192C]'
                                : 'bg-paper border-transparent hover:border-ink/30'
                            }`}
                          >
                            <KikoMoodSticker mood={m.id} size={28} />
                            <span className="text-[9px] font-extrabold mt-0.5">{m.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t-2 border-dashed border-ink/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs font-bold text-slateink">
                      {activeDaySaveRecord ? (
                        <span>
                          ✓ Tersimpan{' '}
                          {new Date(activeDaySaveRecord.savedAt).toLocaleTimeString('id-ID', {
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                          })}{' '}
                          ·{' '}
                          <strong
                            className={
                              activeDaySaveRecord.syncedToSheets
                                ? 'text-matcha-deep'
                                : 'text-cobalt'
                            }
                          >
                            {activeDaySaveRecord.syncedToSheets
                              ? 'Tersinkron Google Sheets'
                              : 'Lokal Browser'}
                          </strong>
                        </span>
                      ) : (
                        <span>Belum ada snapshot harian tersimpan untuk tanggal ini.</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveDailyClick}
                      disabled={syncStatus === 'syncing'}
                      className="pop-btn pop-btn-matcha px-5 py-2.5 text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      <Save className="w-4 h-4" />
                      <span>
                        {syncStatus === 'syncing'
                          ? 'Menyimpan...'
                          : isSheetsConnected
                          ? 'Simpan & Sync ke Google Sheets'
                          : 'Simpan Progress Hari Ini'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 4 Cols: Clean Kiko Companion + 7-Day Real Chart + Daily Save History */}
              <div className="lg:col-span-4 space-y-5">
                <div
                  className="sticker-card p-5 text-center transition-colors"
                  style={{ backgroundColor: stats.isKikoMelted ? '#FFE4D9' : overallStageInfo.cardBg }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] font-bold bg-white border-2 border-ink px-2.5 py-0.5 rounded-lg">
                      {stats.isKikoMelted ? '🪫 BATERAI 0%' : `${overallStageInfo.badge} · ${overallStageInfo.name}`}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-ink">
                      {stats.overallStagePct}%
                    </span>
                  </div>
                  <div className="flex justify-center my-2">
                    <KikoCatRig
                      stage={stats.overallStage}
                      variant={stats.isKikoMelted ? 'melted' : 'evolution'}
                      size={170}
                    />
                  </div>
                  <div className="mt-2 bg-white border-2 border-ink rounded-xl p-2.5">
                    <div className="flex justify-between font-mono text-[10px] font-bold text-slateink mb-1">
                      <span>PROGRES KIKO (MULAI DARI 0)</span>
                      <span className="text-ink">{stats.totalCheckmarks}/15</span>
                    </div>
                    <div className="h-2.5 bg-paper border border-ink rounded-full overflow-hidden">
                      <div
                        className="h-full bg-matcha transition-all duration-500"
                        style={{ width: `${stats.overallStagePct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Clean 7-Day Chart */}
                <div className="sticker-card p-5 bg-white">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display font-extrabold text-base text-ink">
                      Grafik Real-Time 7 Hari
                    </h3>
                    <span className="font-mono text-[11px] font-bold bg-paper border border-ink px-2 py-0.5 rounded">
                      AVG {stats.weeklyConsistencyPct}%
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-1.5 items-end h-28 pt-2">
                    {stats.dailyRates.map((d) => (
                      <div key={d.key} className="flex flex-col items-center gap-1 h-full justify-end">
                        <span className="font-mono text-[9px] font-bold text-slateink">{d.pct}%</span>
                        <div className="w-full flex-1 bg-paper rounded-lg border border-ink/40 flex items-end overflow-hidden p-0.5">
                          <div
                            className={`w-full rounded-sm transition-all duration-500 ${
                              d.pct === 0
                                ? 'bg-transparent'
                                : d.isToday
                                ? 'bg-tangerine'
                                : 'bg-matcha'
                            }`}
                            style={{ height: `${d.pct}%` }}
                          />
                        </div>
                        <span
                          className={`font-mono text-[10px] font-bold ${
                            d.isToday ? 'text-tangerine-deep' : 'text-slateink'
                          }`}
                        >
                          {d.shortDay}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Saved Daily Progress Ledger */}
                <div className="sticker-card p-5 bg-white">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1.5">
                      <History className="w-4 h-4 text-cobalt" />
                      <h3 className="font-display font-extrabold text-base text-ink">
                        Riwayat Simpan Harian
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] font-bold text-slateink">
                      {stats.savedHistoryList.length} hari
                    </span>
                  </div>

                  {stats.savedHistoryList.length === 0 ? (
                    <p className="text-xs font-semibold text-slateink bg-paper rounded-xl p-3 border border-dashed border-ink/25 text-center">
                      Belum ada riwayat tersimpan (0).
                    </p>
                  ) : (
                    <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                      {stats.savedHistoryList.slice(0, 8).map((rec) => (
                        <button
                          key={rec.dateKey}
                          type="button"
                          onClick={() => setActiveDateKey(rec.dateKey)}
                          className="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-ink/20 bg-paper hover:border-ink text-xs"
                        >
                          <div>
                            <div className="font-mono font-bold text-ink">{rec.dateKey}</div>
                            <div className="text-[11px] text-slateink">
                              {rec.doneCount}/{rec.totalHabits} selesai · {rec.pct}%
                            </div>
                          </div>
                          <span
                            className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded border border-ink ${
                              rec.syncedToSheets ? 'bg-matcha-soft text-ink' : 'bg-butter-soft text-ink'
                            }`}
                          >
                            {rec.syncedToSheets ? '☁️ SHEETS' : '💾 LOKAL'}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
         * TAB 2: MATRIKS AKTIVITAS (7 / 14 HARI)
         * =================================================================== */}
        {activeTab === 'matrix' && (
          <div className="sticker-card overflow-hidden bg-white">
            <div className="p-5 border-b-[2.5px] border-ink flex flex-wrap items-center justify-between gap-3 bg-paper">
              <div>
                <h2 className="font-display font-extrabold text-xl text-ink">
                  Matriks Progres {matrixRange} Hari
                </h2>
                <p className="text-xs font-semibold text-slateink">
                  Klik kotak tanggal untuk mencentang langsung. Semua perubahan sinkron real-time.
                </p>
              </div>
              <div className="inline-flex rounded-xl border-2 border-ink overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setMatrixRange(7)}
                  className={`px-3 py-1.5 font-mono text-xs font-bold ${
                    matrixRange === 7 ? 'bg-ink text-butter' : 'text-ink'
                  }`}
                >
                  7 HARI
                </button>
                <button
                  type="button"
                  onClick={() => setMatrixRange(14)}
                  className={`px-3 py-1.5 font-mono text-xs font-bold ${
                    matrixRange === 14 ? 'bg-ink text-butter' : 'text-ink'
                  }`}
                >
                  14 HARI
                </button>
              </div>
            </div>

            {data.habits.length === 0 ? (
              <div className="p-10 text-center">
                <p className="font-display font-bold text-lg text-ink">
                  Belum ada aktivitas di matriks (0).
                </p>
                <p className="text-xs font-semibold text-slateink mt-1">
                  Tambahkan aktivitas pertamamu di tab <strong>Daily Workspace</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('daily')}
                  className="pop-btn pop-btn-tangerine mt-4 px-4 py-2 text-xs"
                >
                  Buka Daily Workspace
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[740px]">
                  <thead>
                    <tr className="bg-paper font-mono text-xs text-ink border-b-2 border-ink">
                      <th className="py-3 px-4">AKTIVITAS</th>
                      <th className="py-3 px-2 text-center">KIKO</th>
                      {matrixDays.map((d) => (
                        <th key={d.key} className="py-3 px-1.5 text-center">
                          <div className={d.isToday ? 'text-tangerine-deep' : 'text-slateink'}>
                            {d.shortDay}
                          </div>
                          <div className={d.isToday ? 'text-tangerine-deep font-black' : ''}>
                            {d.dayNum}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-ink/10">
                    {data.habits.map((h) => {
                      const totalDone = Object.keys(h.logs).filter((d) =>
                        isActivityCompletedOnDate(h, d)
                      ).length;
                      const stage = getStageFromChecks(totalDone);
                      const info = getStageInfo(stage);
                      return (
                        <tr key={h.id} className="hover:bg-paper/60">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <span>{h.icon}</span>
                              <div>
                                <div className="font-bold text-sm text-ink">{h.name}</div>
                                <div className="font-mono text-[10px] text-slateink">
                                  #{h.tag} · {h.type === 'check' ? 'Checklist' : `${h.targetValue} ${h.unit}`}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-2 px-2 text-center">
                            <div
                              className="inline-flex items-center gap-1 border-2 border-ink rounded-xl px-2 py-0.5"
                              style={{ backgroundColor: info.cardBg }}
                            >
                              <KikoCatRig stage={stage} size={28} />
                              <span className="font-mono text-[10px] font-bold">{info.badge}</span>
                            </div>
                          </td>
                          {matrixDays.map((d) => {
                            const done = isActivityCompletedOnDate(h, d.key);
                            const rawVal = Number(h.logs[d.key] || 0);
                            return (
                              <td key={d.key} className="py-3 px-1 text-center">
                                <button
                                  type="button"
                                  aria-label={`Toggle ${h.name} tanggal ${d.key}`}
                                  onClick={() => toggleActivityCheckOnDate(h.id, d.key)}
                                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg border-2 border-ink inline-flex items-center justify-center font-mono text-[10px] font-bold transition-all ${
                                    done
                                      ? 'bg-matcha text-white shadow-[2px_2px_0_#16192C]'
                                      : rawVal > 0
                                      ? 'bg-butter-soft text-ink'
                                      : 'bg-white text-transparent hover:bg-butter-soft'
                                  }`}
                                >
                                  {done ? <Check className="w-4 h-4 stroke-[3.5]" /> : rawVal > 0 ? rawVal : ''}
                                </button>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ===================================================================
         * TAB 3: KALENDER MOOD
         * =================================================================== */}
        {activeTab === 'mood' && (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveMood}
              className="lg:col-span-5 sticker-card p-6 transition-colors"
              style={{ backgroundColor: getMoodInfo(draftMood).softBg }}
            >
              <span className="inline-flex font-mono text-xs font-bold bg-white border-2 border-ink px-3 py-1 rounded-lg mb-3">
                📅 TANGGAL: {selectedMoodDate}
              </span>
              <h2 className="font-display font-extrabold text-2xl text-ink">
                Jurnal Mood Harian
              </h2>

              <div className="my-5 flex flex-col items-center">
                <div className="p-2 rounded-3xl bg-white border-2 border-ink shadow-[4px_4px_0_#16192C]">
                  <KikoMoodSticker mood={draftMood} size={96} />
                </div>
                <div className="mt-3 font-display font-extrabold text-xl text-ink">
                  {getMoodInfo(draftMood).label}
                </div>
                <div className="text-xs font-bold text-slateink">
                  {getMoodInfo(draftMood).tagline}
                </div>
              </div>

              <div className="grid grid-cols-5 gap-1.5 mb-4">
                {SITE_CONFIG.moods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDraftMood(m.id)}
                    className={`flex flex-col items-center p-1.5 rounded-xl border-2 transition-all ${
                      draftMood === m.id
                        ? 'bg-white border-ink -translate-y-1 shadow-[3px_3px_0_#16192C]'
                        : 'bg-white/75 border-transparent hover:border-ink/40'
                    }`}
                  >
                    <KikoMoodSticker mood={m.id} size={34} />
                    <span className="mt-1 text-[10px] font-extrabold text-ink">{m.label}</span>
                  </button>
                ))}
              </div>

              <label className="block font-mono text-[11px] font-bold text-ink mb-1">
                CATATAN SINGKAT (OPSIONAL)
              </label>
              <textarea
                rows={3}
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                placeholder="Apa hal penting yang terjadi hari ini?"
                className="w-full rounded-xl border-2 border-ink bg-white px-3.5 py-2.5 text-sm font-bold text-ink focus:outline-none"
              />

              <button type="submit" className="pop-btn pop-btn-cobalt w-full mt-4 py-3 text-sm">
                {moodSavedToast ? '✓ Mood Tersimpan!' : 'Simpan Mood Tanggal Ini'}
              </button>
            </form>

            <div className="lg:col-span-7 sticker-card p-6 bg-white">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-ink capitalize">
                  {monthName}
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Bulan sebelumnya"
                    onClick={() => setCalMonth(new Date(year, month - 1, 1))}
                    className="w-9 h-9 rounded-xl bg-paper border-2 border-ink flex items-center justify-center hover:bg-butter"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Bulan berikutnya"
                    onClick={() => setCalMonth(new Date(year, month + 1, 1))}
                    className="w-9 h-9 rounded-xl bg-paper border-2 border-ink flex items-center justify-center hover:bg-butter"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center font-mono text-xs font-bold text-slateink mb-2">
                {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: firstWeekday }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                  const dayNum = idx + 1;
                  const key = formatDateKey(new Date(year, month, dayNum));
                  const entry = data.moods[key];
                  const isSelected = key === selectedMoodDate;
                  const isToday = key === stats.todayKey;

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectMoodDate(key)}
                      className={`min-h-[68px] rounded-xl border-2 p-1.5 flex flex-col items-center justify-between transition-all ${
                        isSelected
                          ? 'border-ink bg-butter shadow-[3px_3px_0_#16192C]'
                          : isToday
                          ? 'border-ink bg-cobalt-soft'
                          : 'border-ink/25 bg-paper hover:border-ink'
                      }`}
                    >
                      <span className="font-mono text-[11px] font-bold text-ink">{dayNum}</span>
                      {entry ? (
                        <KikoMoodSticker mood={entry.mood} size={32} />
                      ) : (
                        <span className="text-[10px] font-bold text-slateink/40">•</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
         * TAB 4: RESOLUSI 2027
         * =================================================================== */}
        {activeTab === 'resolutions' && (
          <div className="space-y-6">
            <form onSubmit={handleCreateResolution} className="sticker-card p-6 bg-white">
              <h2 className="font-display font-extrabold text-xl text-ink mb-4">
                Tambah Resolusi 2027
              </h2>
              <div className="grid sm:grid-cols-12 gap-3">
                <div className="sm:col-span-5">
                  <label className="block font-mono text-[11px] font-bold text-slateink mb-1">
                    TARGET RESOLUSI
                  </label>
                  <input
                    type="text"
                    required
                    value={newResTitle}
                    onChange={(e) => setNewResTitle(e.target.value)}
                    placeholder="Contoh: Lulus sertifikasi, Lari 5K..."
                    className="w-full rounded-xl border-2 border-ink bg-paper px-4 py-2.5 text-sm font-bold text-ink focus:outline-none focus:bg-butter-soft"
                  />
                </div>
                <div className="sm:col-span-5">
                  <label className="block font-mono text-[11px] font-bold text-slateink mb-1">
                    KENAPA INI PENTING?
                  </label>
                  <input
                    type="text"
                    value={newResWhy}
                    onChange={(e) => setNewResWhy(e.target.value)}
                    placeholder="Alasan personal yang bikin kamu konsisten..."
                    className="w-full rounded-xl border-2 border-ink bg-paper px-4 py-2.5 text-sm font-bold text-ink focus:outline-none focus:bg-butter-soft"
                  />
                </div>
                <div className="sm:col-span-2 flex items-end">
                  <button
                    type="submit"
                    className="pop-btn pop-btn-tangerine w-full py-2.5 px-4 text-sm inline-flex items-center justify-center gap-1"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah</span>
                  </button>
                </div>
              </div>
            </form>

            {data.resolutions.length === 0 ? (
              <div className="sticker-card p-8 bg-white text-center text-sm font-bold text-slateink">
                Belum ada resolusi 2027 (0). Tambahkan target pertamamu di form atas.
              </div>
            ) : (
              <div className="space-y-4">
                {data.resolutions.map((res) => {
                  const doneMonths = res.months.filter(Boolean).length;
                  const pct = Math.round((doneMonths / 12) * 100);
                  const stage = Math.min(
                    6,
                    Math.max(1, Math.ceil(doneMonths / 2) + (doneMonths > 0 ? 1 : 0))
                  ) as CatStage;
                  return (
                    <div key={res.id} className="sticker-card p-5 sm:p-6 bg-white">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-2xl bg-butter-soft border-2 border-ink flex items-center justify-center shrink-0">
                            <KikoCatRig stage={stage} size={62} />
                          </div>
                          <div>
                            <h3 className="font-display font-extrabold text-xl text-ink">
                              {res.title}
                            </h3>
                            <p className="text-xs sm:text-sm font-semibold text-slateink mt-0.5">
                              💡 {res.why}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 self-end sm:self-center">
                          <span className="font-mono font-bold text-sm bg-butter border-2 border-ink px-3 py-1 rounded-xl">
                            {pct}% ({doneMonths}/12)
                          </span>
                          <button
                            type="button"
                            onClick={() => deleteResolution(res.id)}
                            aria-label={`Hapus resolusi ${res.title}`}
                            className="p-2 rounded-lg text-slateink hover:text-tangerine-deep hover:bg-tangerine-soft"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 h-3 rounded-full bg-paper border-2 border-ink overflow-hidden p-0.5">
                        <div
                          className="h-full rounded-full bg-cobalt transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <div className="mt-4 grid grid-cols-6 sm:grid-cols-12 gap-2">
                        {MONTH_LABELS.map((mLabel, mIdx) => {
                          const checked = res.months[mIdx];
                          return (
                            <button
                              key={mLabel}
                              type="button"
                              onClick={() => toggleResolutionMonth(res.id, mIdx)}
                              className={`py-2 rounded-xl border-2 border-ink font-mono text-xs font-bold transition-all ${
                                checked
                                  ? 'bg-matcha text-white shadow-[2px_2px_0_#16192C]'
                                  : 'bg-paper text-slateink hover:bg-butter-soft'
                              }`}
                            >
                              {mLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ===================================================================
         * TAB 5: GALERI KIKO
         * =================================================================== */}
        {activeTab === 'gallery' && (
          <div className="sticker-card p-6 bg-white">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-ink">
                  Galeri Koleksi Form Kiko
                </h2>
                <p className="text-sm font-semibold text-slateink">
                  Level Kiko saat ini:{' '}
                  <strong className="text-cobalt">
                    {overallStageInfo.badge} — {overallStageInfo.name}
                  </strong>{' '}
                  ({stats.totalCheckmarks} total aktivitas selesai)
                </p>
              </div>
              <span className="font-mono text-xs font-bold bg-butter border-2 border-ink px-3 py-1 rounded-lg">
                MULAI DARI 0 → 15 SELESAI
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SITE_CONFIG.evolutionStages.map((s) => {
                const unlocked = stats.overallStage >= s.level;
                return (
                  <div
                    key={s.level}
                    className={`rounded-2xl border-2 border-ink p-5 text-center transition-all ${
                      unlocked ? 'shadow-[4px_4px_0_#16192C]' : 'opacity-65 bg-paper'
                    }`}
                    style={{ backgroundColor: unlocked ? s.cardBg : undefined }}
                  >
                    <div className="flex justify-center">
                      <KikoCatRig stage={s.level} size={135} />
                    </div>
                    <span
                      className={`inline-block mt-2 font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-lg border-2 border-ink ${
                        unlocked ? 'bg-matcha text-white' : 'bg-white text-slateink'
                      }`}
                    >
                      {unlocked ? '✓ TERBUKA' : `TERKUNCI · ${s.minChecks} SELESAI`}
                    </span>
                    <h3 className="mt-2 font-display font-extrabold text-lg text-ink">
                      {s.badge}: {s.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-ink/80">{s.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ===================================================================
         * TAB 6: GOOGLE DRIVE & SHEETS SYNC HUB
         * =================================================================== */}
        {activeTab === 'sync' && (
          <GoogleSheetsSyncPanel
            syncConfig={syncConfig}
            setSyncConfig={setSyncConfig}
            syncStatus={syncStatus}
            syncMessage={syncMessage}
            syncLogs={syncLogs}
            diskDbAvailable={diskDbAvailable}
            diskDbFilePath={diskDbFilePath}
            lastDiskSavedAt={lastDiskSavedAt}
            isSheetsConnected={isSheetsConnected}
            onTestConnect={testAndConnectSheets}
            onSyncAll={syncAllToSheets}
            onPull={pullFromSheets}
            onExportWorkbook={exportFullWorkbook}
            onExportCsv={exportHabitsCsv}
            onExportJson={exportJson}
            onImportJson={importJson}
            onClearAllData={clearAllData}
          />
        )}
      </main>

      {/* Clean Minimal Personal Footer */}
      <footer className="border-t-[2.5px] border-ink bg-ink text-white py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono">
          <span className="text-white/80">
            🐾 HABBIES — PERSONAL NOTION-STYLE DAILY ACTIVITY TRACKER · REAL-TIME GOOGLE SHEETS SYNC
          </span>
          <a
            href={SITE_CONFIG.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-butter hover:underline inline-flex items-center gap-1.5 font-bold"
          >
            <Github className="w-4 h-4" />
            <span>codecryptide/HabbiesActivity</span>
          </a>
        </div>
      </footer>
    </div>
  );
};
