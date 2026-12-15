import React, { useState } from 'react';
import {
  BatteryLow,
  CalendarHeart,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  CloudOff,
  Edit3,
  FileSpreadsheet,
  Flame,
  Github,
  History,
  LayoutDashboard,
  ListChecks,
  Plus,
  RefreshCw,
  Save,
  Sparkles,
  Target,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import {
  CatStage,
  MoodId,
  SITE_CONFIG,
  getDaysUntil2027WIB,
  getMoodInfo,
  getStageFromChecks,
  getStageInfo,
} from '../config/siteConfig';
import { KikoCatRig, KikoMoodSticker } from '../components/cat/KikoCatRig';
import { GoogleSheetsSyncPanel } from '../components/sync/GoogleSheetsSyncPanel';
import {
  HabitCategory,
  formatDateKey,
  formatIndonesianDate,
  getLastNDays,
  shiftDateKey,
  useHabbiesStore,
} from '../hooks/useHabbiesStore';

type AppTab = 'daily' | 'habits' | 'mood' | 'resolutions' | 'gallery' | 'sync';

const CATEGORIES: HabitCategory[] = [
  'Kesehatan',
  'Produktivitas',
  'Belajar',
  'Mindfulness',
  'Finansial',
];

const EMOJI_PRESETS = ['💧', '🏃', '📖', '💻', '🌙', '🧘', '🥗', '💰', '✍️', '🎯', '🎸', '🧹'];
const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export const HabbiesWebApp: React.FC = () => {
  const {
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
  } = useHabbiesStore();

  const [activeTab, setActiveTab] = useState<AppTab>('daily');
  const [editingName, setEditingName] = useState(false);
  const [previewMelted, setPreviewMelted] = useState(false);

  // Active Date Navigator for Daily View
  const [activeDateKey, setActiveDateKey] = useState(stats.todayKey);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Habit Matrix range (7 or 14 days) + Add/Edit state
  const [matrixRange, setMatrixRange] = useState<7 | 14>(7);
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitIcon, setNewHabitIcon] = useState('⚡');
  const [newHabitCat, setNewHabitCat] = useState<HabitCategory>('Produktivitas');
  const [newHabitTarget, setNewHabitTarget] = useState<number>(7);
  const [editingHabitId, setEditingHabitId] = useState<string | null>(null);
  const [editHabitName, setEditHabitName] = useState('');
  const [editHabitCat, setEditHabitCat] = useState<HabitCategory>('Produktivitas');
  const [editHabitTarget, setEditHabitTarget] = useState<number>(7);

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

  const daysLeft2027 = getDaysUntil2027WIB();
  const matrixDays = getLastNDays(matrixRange, stats.todayKey);
  const overallStageInfo = getStageInfo(stats.overallStage);
  const showMelted = stats.isKikoMelted || previewMelted;

  // Selected date derived stats
  const activeDayDoneCount = data.habits.filter((h) => Boolean(h.logs[activeDateKey])).length;
  const activeDayPct =
    data.habits.length > 0 ? Math.round((activeDayDoneCount / data.habits.length) * 100) : 0;
  const activeDayMood = data.moods[activeDateKey]?.mood ?? 'senang';
  const activeDayNote = data.dailyNotes[activeDateKey] ?? '';
  const activeDaySaveRecord = data.savedDays[activeDateKey];

  const handleSaveDailyClick = async () => {
    const result = await saveDailyProgress(activeDateKey);
    if (result.syncedToSheets) {
      setSaveToast(`✓ Progress ${activeDateKey} tersimpan & tersinkron ke Google Sheets!`);
    } else if (result.ok) {
      setSaveToast(`✓ Progress ${activeDateKey} tersimpan di perangkat (lokal).`);
    } else {
      setSaveToast(`⚠️ Tersimpan lokal, gagal sync Sheets: ${result.error || 'cek koneksi'}`);
    }
    setTimeout(() => setSaveToast(null), 3500);
  };

  const handleCreateHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    addHabit(newHabitName, newHabitIcon, newHabitCat, newHabitTarget);
    setNewHabitName('');
  };

  const startEditHabit = (h: (typeof data.habits)[number]) => {
    setEditingHabitId(h.id);
    setEditHabitName(h.name);
    setEditHabitCat(h.category);
    setEditHabitTarget(h.targetPerWeek || 7);
  };

  const commitEditHabit = (id: string) => {
    updateHabit(id, {
      name: editHabitName,
      category: editHabitCat,
      targetPerWeek: editHabitTarget,
    });
    setEditingHabitId(null);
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

  const year = calMonth.getFullYear();
  const month = calMonth.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = calMonth.toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric',
  });

  const navTabs: { id: AppTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'daily', label: 'Harian & Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'habits', label: 'Habit & Matriks', icon: <ListChecks className="w-4 h-4" /> },
    { id: 'mood', label: 'Kalender Mood', icon: <CalendarHeart className="w-4 h-4" /> },
    { id: 'resolutions', label: 'Resolusi 2027', icon: <Target className="w-4 h-4" /> },
    { id: 'gallery', label: 'Galeri Kiko', icon: <Sparkles className="w-4 h-4" /> },
    {
      id: 'sync',
      label: 'Google Drive Sync',
      icon: <FileSpreadsheet className="w-4 h-4" />,
      badge: isSheetsConnected ? 'ON' : 'SETUP',
    },
  ];

  return (
    <div className="min-h-screen bg-notebook-grid text-ink flex flex-col">
      {/* Top Personal Daily HUD Header */}
      <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-md border-b-[2.5px] border-ink px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Brand Stamp */}
          <div className="flex items-center gap-2.5">
            <KikoMoodSticker mood="luar-biasa" size={40} />
            <div className="leading-none">
              <div className="font-display font-extrabold text-lg sm:text-xl text-ink flex items-center gap-1.5">
                <span>{SITE_CONFIG.brand.name}</span>
                <span className="font-mono text-[10px] bg-butter border-2 border-ink px-1.5 py-0.5 rounded-md -rotate-2">
                  PERSONAL
                </span>
              </div>
              <div className="font-mono text-[10px] font-bold text-slateink mt-0.5">
                DAILY HABIT TRACKER · GOOGLE DRIVE READY
              </div>
            </div>
          </div>

          {/* Right Quick Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            {daysLeft2027 > 0 && (
              <span className="hidden lg:inline-flex items-center gap-1 font-mono text-xs font-bold bg-cobalt-soft border-2 border-ink text-ink px-2.5 py-1 rounded-lg">
                ⏳ H-{daysLeft2027} KE 2027
              </span>
            )}

            {/* Google Drive Sync Status Pill */}
            <button
              type="button"
              onClick={() => setActiveTab('sync')}
              className={`px-3 py-1.5 rounded-xl border-2 border-ink font-mono text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
                isSheetsConnected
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
                  ? 'Syncing...'
                  : isSheetsConnected
                  ? 'Drive Synced'
                  : 'Connect Google Drive'}
              </span>
            </button>

            {/* Quick Save Today CTA */}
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

        {/* Workspace Navigation Tabs */}
        <div className="max-w-7xl mx-auto mt-3 flex items-center gap-2 overflow-x-auto pb-1">
          {navTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 px-3.5 sm:px-4 py-2 rounded-xl font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 border-2 border-ink transition-all ${
                  active
                    ? 'bg-butter text-ink shadow-[3px_3px_0_#16192C]'
                    : 'bg-white text-slateink hover:bg-butter-soft hover:text-ink'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`font-mono text-[9px] px-1.5 py-0.5 rounded border border-ink ${
                      tab.badge === 'ON'
                        ? 'bg-matcha text-white'
                        : 'bg-tangerine text-white'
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

      {/* Global Save Feedback Banner */}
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
         * TAB 1: HARIAN & DASHBOARD (FULL DAILY SAVE PROGRESS WORKSPACE)
         * =================================================================== */}
        {activeTab === 'daily' && (
          <div className="space-y-6">
            {/* Top Greeting + Date Navigator Row */}
            <div className="sticker-card p-5 sm:p-6 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
                    Hai,
                  </h1>
                  {editingName ? (
                    <input
                      type="text"
                      value={data.userName}
                      onChange={(e) => setUserName(e.target.value)}
                      onBlur={() => setEditingName(false)}
                      onKeyDown={(e) => e.key === 'Enter' && setEditingName(false)}
                      autoFocus
                      className="font-display font-extrabold text-2xl sm:text-3xl text-cobalt bg-butter-soft border-2 border-ink rounded-xl px-2.5 py-0.5 focus:outline-none w-48"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEditingName(true)}
                      title="Klik untuk ganti namamu"
                      className="font-display font-extrabold text-2xl sm:text-3xl bg-butter border-2 border-ink px-2.5 py-0.5 rounded-xl hover:-rotate-1 transition-transform"
                    >
                      {data.userName}!
                    </button>
                  )}
                </div>
                <p className="text-xs sm:text-sm font-bold text-slateink mt-1.5">
                  Catat &amp; simpan progres harianmu per tanggal.{' '}
                  {isSheetsConnected ? (
                    <span className="text-matcha-deep">
                      Tersambung ke Google Sheets ({syncConfig.spreadsheetName || 'Google Drive'}).
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab('sync')}
                      className="text-cobalt underline font-extrabold"
                    >
                      Hubungkan ke Google Sheets di Drive →
                    </button>
                  )}
                </p>
              </div>

              {/* Date Switcher for Per-Daily Progress */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-label="Hari sebelumnya"
                  onClick={() => setActiveDateKey(shiftDateKey(activeDateKey, -1))}
                  className="w-10 h-10 rounded-xl bg-paper border-2 border-ink flex items-center justify-center hover:bg-butter"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <input
                  type="date"
                  aria-label="Pilih tanggal progress"
                  value={activeDateKey}
                  onChange={(e) => e.target.value && setActiveDateKey(e.target.value)}
                  className="rounded-xl border-2 border-ink bg-butter-soft px-3 py-2 font-mono text-xs sm:text-sm font-bold text-ink focus:outline-none"
                />

                <button
                  type="button"
                  aria-label="Hari berikutnya"
                  onClick={() => setActiveDateKey(shiftDateKey(activeDateKey, 1))}
                  className="w-10 h-10 rounded-xl bg-paper border-2 border-ink flex items-center justify-center hover:bg-butter"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {activeDateKey !== stats.todayKey && (
                  <button
                    type="button"
                    onClick={() => setActiveDateKey(stats.todayKey)}
                    className="pop-btn pop-btn-cobalt px-3 py-2 text-xs"
                  >
                    Hari Ini
                  </button>
                )}
              </div>
            </div>

            {/* 4 Colored Neo-Sticker KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="sticker-card-sm p-4 bg-tangerine-soft flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-tangerine border-2 border-ink flex items-center justify-center text-white shrink-0">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-mono font-bold text-xl sm:text-2xl text-ink">
                    {stats.currentStreak} hari
                  </div>
                  <div className="text-xs font-bold text-slateink">Streak Aktif</div>
                </div>
              </div>

              <div className="sticker-card-sm p-4 bg-butter-soft flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-butter border-2 border-ink flex items-center justify-center text-ink shrink-0">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-mono font-bold text-xl sm:text-2xl text-ink">
                    {stats.bestStreak} hari
                  </div>
                  <div className="text-xs font-bold text-slateink">Best Streak</div>
                </div>
              </div>

              <div className="sticker-card-sm p-4 bg-matcha-soft flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-matcha border-2 border-ink flex items-center justify-center text-white shrink-0">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <div>
                  <div className="font-mono font-bold text-xl sm:text-2xl text-ink">
                    {stats.totalCheckmarks}
                  </div>
                  <div className="text-xs font-bold text-slateink">Total Centang</div>
                </div>
              </div>

              <div className="sticker-card-sm p-4 bg-cobalt-soft flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-cobalt border-2 border-ink flex items-center justify-center text-white shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-mono font-bold text-xl sm:text-2xl text-ink">
                    {stats.weeklyConsistencyPct}%
                  </div>
                  <div className="text-xs font-bold text-slateink">Konsistensi 7 Hari</div>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Left 7 Cols: FULL PER-DAILY PROGRESS CARD */}
              <div className="lg:col-span-7 space-y-6">
                <div className="sticker-card p-5 sm:p-6 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div>
                      <span className="font-mono text-[11px] font-bold text-cobalt uppercase">
                        PROGRESS HARIAN · {activeDateKey === stats.todayKey ? 'HARI INI' : activeDateKey}
                      </span>
                      <h2 className="font-display font-extrabold text-xl sm:text-2xl text-ink capitalize">
                        {formatIndonesianDate(activeDateKey)}
                      </h2>
                    </div>

                    <div className="text-right">
                      <span className="font-mono font-bold text-lg bg-butter border-2 border-ink px-3 py-1 rounded-xl">
                        {activeDayDoneCount}/{data.habits.length} ({activeDayPct}%)
                      </span>
                    </div>
                  </div>

                  {/* Daily Completion Bar */}
                  <div className="h-3.5 rounded-full bg-paper border-2 border-ink overflow-hidden p-0.5 mb-5">
                    <div
                      className="h-full rounded-full bg-matcha transition-all duration-300"
                      style={{ width: `${Math.max(4, activeDayPct)}%` }}
                    />
                  </div>

                  {/* Habit Checkboxes for Selected Date */}
                  {data.habits.length === 0 ? (
                    <div className="text-center py-8 text-sm font-bold text-slateink">
                      Belum ada habit. Klik tab <strong>Habit &amp; Matriks</strong> untuk menambah aktivitasmu!
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {data.habits.map((h) => {
                        const isDone = Boolean(h.logs[activeDateKey]);
                        const checks = Object.values(h.logs).filter(Boolean).length;
                        const lvl = getStageFromChecks(checks);
                        return (
                          <button
                            key={h.id}
                            type="button"
                            onClick={() => {
                              toggleHabitDate(h.id, activeDateKey);
                              if (previewMelted) setPreviewMelted(false);
                            }}
                            className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3 rounded-xl border-2 border-ink transition-all ${
                              isDone
                                ? 'bg-matcha-soft shadow-[2px_2px_0_#16192C]'
                                : 'bg-paper hover:bg-butter-soft shadow-[3px_3px_0_#16192C]'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`w-6 h-6 rounded-lg border-2 border-ink flex items-center justify-center shrink-0 ${
                                  isDone ? 'bg-matcha text-white' : 'bg-white text-transparent'
                                }`}
                              >
                                <Check className="w-4 h-4 stroke-[3.5]" />
                              </span>
                              <span className="text-lg shrink-0">{h.icon}</span>
                              <div className="min-w-0">
                                <div
                                  className={`font-bold text-sm sm:text-base truncate ${
                                    isDone ? 'line-through text-slateink' : 'text-ink'
                                  }`}
                                >
                                  {h.name}
                                </div>
                                <div className="font-mono text-[10px] font-bold text-slateink">
                                  {h.category} · Target {h.targetPerWeek || 7}x/mgg
                                </div>
                              </div>
                            </div>
                            <span className="font-mono text-[11px] font-bold bg-butter border-2 border-ink px-2 py-0.5 rounded-lg shrink-0">
                              LV.0{lvl}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Quick Daily Mood Picker */}
                  <div className="mt-5 pt-5 border-t-2 border-dashed border-ink/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[11px] font-bold text-slateink">
                        MOOD TANGGAL INI: {getMoodInfo(activeDayMood).label.toUpperCase()}
                      </span>
                      <span className="text-[11px] font-bold text-slateink">
                        {getMoodInfo(activeDayMood).tagline}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {SITE_CONFIG.moods.map((m) => {
                        const selected = m.id === activeDayMood;
                        return (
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
                            className={`flex flex-col items-center p-1.5 rounded-xl border-2 transition-all ${
                              selected
                                ? 'bg-butter-soft border-ink -translate-y-0.5 shadow-[3px_3px_0_#16192C]'
                                : 'bg-paper border-transparent hover:border-ink/40'
                            }`}
                          >
                            <KikoMoodSticker mood={m.id} size={32} />
                            <span className="mt-1 text-[10px] font-extrabold text-ink">
                              {m.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Daily Reflection Note */}
                  <div className="mt-4">
                    <label className="block font-mono text-[11px] font-bold text-slateink mb-1">
                      CATATAN / REFLEKSI HARIAN (IKUT TERSIMPAN KE GOOGLE SHEETS)
                    </label>
                    <textarea
                      rows={2}
                      value={activeDayNote}
                      onChange={(e) => setDailyNote(activeDateKey, e.target.value)}
                      placeholder="Apa pencapaian kecil atau evaluasi untuk tanggal ini?"
                      className="w-full rounded-xl border-2 border-ink bg-paper px-3.5 py-2.5 text-sm font-bold text-ink focus:outline-none focus:bg-butter-soft"
                    />
                  </div>

                  {/* Explicit Save Daily Progress Button */}
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs font-bold text-slateink">
                      {activeDaySaveRecord ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Check className="w-4 h-4 text-matcha-deep stroke-[3]" />
                          Terakhir disimpan:{' '}
                          {new Date(activeDaySaveRecord.savedAt).toLocaleTimeString('id-ID', {
                            hour: '2-digit',
                            minute: '2-digit',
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
                              ? 'Tersinkron di Google Drive'
                              : 'Lokal'}
                          </strong>
                        </span>
                      ) : (
                        <span>Belum disimpan ke log harian permanen.</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveDailyClick}
                      disabled={syncStatus === 'syncing'}
                      className="pop-btn pop-btn-tangerine px-5 py-3 text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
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

                {/* Daily Save History Ledger */}
                <div className="sticker-card p-5 sm:p-6 bg-white">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <History className="w-5 h-5 text-cobalt" />
                      <h3 className="font-display font-extrabold text-lg text-ink">
                        Riwayat Simpan Harian
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] font-bold bg-paper border border-ink px-2 py-0.5 rounded">
                      {stats.savedHistoryList.length} HARI TERSIMPAN
                    </span>
                  </div>

                  {stats.savedHistoryList.length === 0 ? (
                    <p className="text-xs font-bold text-slateink">
                      Klik tombol "Simpan Progress Hari Ini" di atas untuk mencatat riwayat harian pertamamu.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {stats.savedHistoryList.slice(0, 10).map((rec) => (
                        <button
                          key={rec.dateKey}
                          type="button"
                          onClick={() => setActiveDateKey(rec.dateKey)}
                          className="w-full text-left flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border-2 border-ink/20 bg-paper hover:border-ink transition-colors"
                        >
                          <div>
                            <div className="font-mono text-xs font-bold text-ink">
                              {rec.dateKey}
                            </div>
                            <div className="text-[11px] font-semibold text-slateink">
                              {rec.doneCount}/{rec.totalHabits} habit selesai ({rec.pct}%)
                            </div>
                          </div>
                          <span
                            className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-md border border-ink ${
                              rec.syncedToSheets
                                ? 'bg-matcha-soft text-ink'
                                : 'bg-butter-soft text-ink'
                            }`}
                          >
                            {rec.syncedToSheets ? '☁️ GOOGLE SHEETS' : '💾 LOKAL'}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right 5 Cols: Kiko Companion + 7-Day Activity Chart */}
              <div className="lg:col-span-5 space-y-6">
                <div
                  className="sticker-card p-6 flex flex-col items-center text-center justify-between transition-colors"
                  style={{ backgroundColor: showMelted ? '#FFE4D9' : overallStageInfo.cardBg }}
                >
                  <div className="w-full flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold bg-white border-2 border-ink px-2.5 py-1 rounded-lg shadow-[2px_2px_0_#16192C]">
                      {showMelted
                        ? '🪫 BATERAI 0%'
                        : `${overallStageInfo.badge} · ${overallStageInfo.name}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewMelted((v) => !v)}
                      title="Simulasi mode bolos 3 hari"
                      className="px-2.5 py-1 rounded-lg bg-white border-2 border-ink font-mono text-[10px] font-bold hover:bg-butter inline-flex items-center gap-1"
                    >
                      <BatteryLow className="w-3.5 h-3.5 text-tangerine" />
                      <span>{previewMelted ? 'Aktifkan' : 'Test 0%'}</span>
                    </button>
                  </div>

                  <div className="my-4">
                    <KikoCatRig
                      stage={stats.overallStage}
                      variant={showMelted ? 'melted' : 'evolution'}
                      size={210}
                    />
                  </div>

                  <p className="text-sm font-bold text-ink/85 max-w-xs">
                    {showMelted
                      ? 'Belum ada aktivitas 3 hari berturut-turut! Centang 1 habit di samping biar Kiko penuh baterai lagi.'
                      : overallStageInfo.description}
                  </p>

                  <div className="w-full mt-5 bg-white border-2 border-ink rounded-2xl p-3.5 shadow-[3px_3px_0_#16192C]">
                    <div className="flex justify-between font-mono text-xs font-bold text-ink mb-1.5">
                      <span>MENUJU KIKO LEGEND</span>
                      <span className="text-cobalt">
                        {Math.round((stats.overallStage / 6) * 100)}%
                      </span>
                    </div>
                    <div className="h-3.5 rounded-full bg-paper border-2 border-ink overflow-hidden p-0.5">
                      <div
                        className="h-full rounded-full bg-matcha transition-all duration-500"
                        style={{ width: `${(stats.overallStage / 6) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* 7-Day Activity Bar Chart */}
                <div className="sticker-card p-6 bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-extrabold text-lg text-ink">
                      Grafik 7 Hari Terakhir
                    </h3>
                    <span className="font-mono text-xs font-bold bg-matcha-soft border-2 border-ink px-2.5 py-0.5 rounded-lg">
                      AVG {stats.weeklyConsistencyPct}%
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-2 items-end h-36 pt-3">
                    {stats.dailyRates.map((d) => (
                      <div key={d.key} className="flex flex-col items-center gap-1.5 h-full justify-end">
                        <span className="font-mono text-[10px] font-bold text-slateink">{d.pct}%</span>
                        <div className="w-full flex-1 bg-paper rounded-xl border-2 border-ink flex items-end overflow-hidden p-0.5">
                          <div
                            className={`w-full rounded-md transition-all duration-500 ${
                              d.isToday ? 'bg-tangerine' : 'bg-matcha'
                            }`}
                            style={{ height: `${Math.max(10, d.pct)}%` }}
                          />
                        </div>
                        <span
                          className={`font-mono text-[11px] font-bold ${
                            d.isToday ? 'text-tangerine-deep' : 'text-slateink'
                          }`}
                        >
                          {d.shortDay}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
         * TAB 2: HABIT TRACKER (FULL CRUD + EDIT + 7/14-DAY MATRIX)
         * =================================================================== */}
        {activeTab === 'habits' && (
          <div className="space-y-6">
            <form onSubmit={handleCreateHabit} className="sticker-card p-5 sm:p-6 bg-white">
              <h2 className="font-display font-extrabold text-xl text-ink mb-4">
                Tambah Aktivitas Harian Baru
              </h2>
              <div className="grid sm:grid-cols-12 gap-3">
                <div className="sm:col-span-5">
                  <label className="block font-mono text-[11px] font-bold text-slateink mb-1">
                    NAMA AKTIVITAS
                  </label>
                  <input
                    type="text"
                    required
                    value={newHabitName}
                    onChange={(e) => setNewHabitName(e.target.value)}
                    placeholder="Contoh: Meditasi 10 menit, Coding 1 jam..."
                    className="w-full rounded-xl border-2 border-ink bg-paper px-4 py-2.5 text-sm font-bold text-ink focus:outline-none focus:bg-butter-soft"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block font-mono text-[11px] font-bold text-slateink mb-1">
                    KATEGORI
                  </label>
                  <select
                    value={newHabitCat}
                    onChange={(e) => setNewHabitCat(e.target.value as HabitCategory)}
                    className="w-full rounded-xl border-2 border-ink bg-paper px-3 py-2.5 text-sm font-bold text-ink focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[11px] font-bold text-slateink mb-1">
                    TARGET / MGG
                  </label>
                  <select
                    value={newHabitTarget}
                    onChange={(e) => setNewHabitTarget(Number(e.target.value))}
                    className="w-full rounded-xl border-2 border-ink bg-paper px-3 py-2.5 text-sm font-bold text-ink focus:outline-none"
                  >
                    {[7, 6, 5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n}x / minggu
                      </option>
                    ))}
                  </select>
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

              <div className="mt-3 flex items-center gap-1.5 flex-wrap">
                <span className="font-mono text-[11px] font-bold text-slateink mr-1">IKON:</span>
                {EMOJI_PRESETS.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setNewHabitIcon(em)}
                    className={`w-8 h-8 rounded-lg border-2 text-base flex items-center justify-center transition-all ${
                      newHabitIcon === em
                        ? 'bg-butter border-ink scale-110 shadow-[2px_2px_0_#16192C]'
                        : 'bg-white border-ink/30 hover:border-ink'
                    }`}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </form>

            {/* 7/14-Day Interactive Matrix */}
            <div className="sticker-card overflow-hidden bg-white">
              <div className="p-5 border-b-[2.5px] border-ink flex flex-wrap items-center justify-between gap-3 bg-butter-soft">
                <div>
                  <h2 className="font-display font-extrabold text-xl text-ink">
                    Matriks Habit {matrixRange} Hari + Evolusi Kiko
                  </h2>
                  <p className="text-xs font-bold text-slateink">
                    Centang kotak tanggal langsung atau klik ikon pensil untuk mengedit habit.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-xl border-2 border-ink overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => setMatrixRange(7)}
                      className={`px-3 py-1 font-mono text-xs font-bold ${
                        matrixRange === 7 ? 'bg-ink text-butter' : 'text-ink'
                      }`}
                    >
                      7 HARI
                    </button>
                    <button
                      type="button"
                      onClick={() => setMatrixRange(14)}
                      className={`px-3 py-1 font-mono text-xs font-bold ${
                        matrixRange === 14 ? 'bg-ink text-butter' : 'text-ink'
                      }`}
                    >
                      14 HARI
                    </button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[740px]">
                  <thead>
                    <tr className="bg-paper font-mono text-xs text-ink border-b-2 border-ink">
                      <th className="py-3 px-4">AKTIVITAS</th>
                      <th className="py-3 px-3 text-center">KIKO</th>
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
                      <th className="py-3 px-3 text-center">AKSI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-ink/10">
                    {data.habits.map((h) => {
                      const checks = Object.values(h.logs).filter(Boolean).length;
                      const last7Checks = getLastNDays(7).filter((d) => h.logs[d.key]).length;
                      const stage = getStageFromChecks(checks);
                      const info = getStageInfo(stage);
                      const isEditing = editingHabitId === h.id;

                      return (
                        <tr key={h.id} className="hover:bg-paper/70">
                          <td className="py-3 px-4">
                            {isEditing ? (
                              <div className="space-y-1.5 min-w-[200px]">
                                <input
                                  type="text"
                                  value={editHabitName}
                                  onChange={(e) => setEditHabitName(e.target.value)}
                                  className="w-full rounded-lg border-2 border-ink bg-white px-2.5 py-1 text-xs font-bold"
                                />
                                <div className="flex gap-1.5">
                                  <select
                                    value={editHabitCat}
                                    onChange={(e) => setEditHabitCat(e.target.value as HabitCategory)}
                                    className="rounded-lg border-2 border-ink bg-white px-2 py-0.5 text-[11px] font-bold"
                                  >
                                    {CATEGORIES.map((c) => (
                                      <option key={c} value={c}>{c}</option>
                                    ))}
                                  </select>
                                  <select
                                    value={editHabitTarget}
                                    onChange={(e) => setEditHabitTarget(Number(e.target.value))}
                                    className="rounded-lg border-2 border-ink bg-white px-2 py-0.5 text-[11px] font-bold"
                                  >
                                    {[7, 6, 5, 4, 3, 2, 1].map((n) => (
                                      <option key={n} value={n}>{n}x/mgg</option>
                                    ))}
                                  </select>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2.5">
                                <span className="text-xl">{h.icon}</span>
                                <div>
                                  <div className="font-bold text-sm text-ink">{h.name}</div>
                                  <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                                    <span className="font-mono text-[10px] font-bold bg-cobalt-soft border border-ink px-1.5 py-0.5 rounded">
                                      {h.category}
                                    </span>
                                    <span
                                      className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border border-ink ${
                                        last7Checks >= (h.targetPerWeek || 7)
                                          ? 'bg-matcha-soft text-ink'
                                          : 'bg-paper text-slateink'
                                      }`}
                                    >
                                      {last7Checks}/{h.targetPerWeek || 7} mgg
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </td>

                          <td className="py-2 px-3 text-center">
                            <div
                              className="inline-flex items-center gap-1 border-2 border-ink rounded-xl px-2 py-1"
                              style={{ backgroundColor: info.cardBg }}
                            >
                              <KikoCatRig stage={stage} size={32} />
                              <span className="font-mono text-[10px] font-bold text-ink">
                                {info.badge}
                              </span>
                            </div>
                          </td>

                          {matrixDays.map((d) => {
                            const checked = Boolean(h.logs[d.key]);
                            return (
                              <td key={d.key} className="py-3 px-1 text-center">
                                <button
                                  type="button"
                                  aria-label={`Centang ${h.name} tanggal ${d.key}`}
                                  onClick={() => toggleHabitDate(h.id, d.key)}
                                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg border-2 border-ink inline-flex items-center justify-center transition-all ${
                                    checked
                                      ? 'bg-matcha text-white shadow-[2px_2px_0_#16192C]'
                                      : 'bg-white text-transparent hover:bg-butter-soft'
                                  }`}
                                >
                                  <Check className="w-4 h-4 stroke-[3.5]" />
                                </button>
                              </td>
                            );
                          })}

                          <td className="py-3 px-3 text-center">
                            <div className="inline-flex items-center gap-1">
                              {isEditing ? (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => commitEditHabit(h.id)}
                                    aria-label="Simpan edit habit"
                                    className="p-1.5 rounded-lg bg-matcha text-white border border-ink"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingHabitId(null)}
                                    aria-label="Batal edit habit"
                                    className="p-1.5 rounded-lg bg-paper text-ink border border-ink"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => startEditHabit(h)}
                                    aria-label={`Edit ${h.name}`}
                                    className="p-1.5 rounded-lg text-slateink hover:text-cobalt hover:bg-cobalt-soft transition-colors"
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => deleteHabit(h.id)}
                                    aria-label={`Hapus ${h.name}`}
                                    className="p-1.5 rounded-lg text-slateink hover:text-tangerine-deep hover:bg-tangerine-soft transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
         * TAB 3: MOOD CALENDAR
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
                Stiker Mood &amp; Jurnal Harian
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
                placeholder="Apa hal kecil yang bikin kamu semangat hari ini?"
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

                    <div className="mt-4 h-3.5 rounded-full bg-paper border-2 border-ink overflow-hidden p-0.5">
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
                  Level Kiko utamamu saat ini:{' '}
                  <strong className="text-cobalt">
                    {overallStageInfo.badge} — {overallStageInfo.name}
                  </strong>{' '}
                  ({stats.totalCheckmarks} total centang)
                </p>
              </div>
              <span className="font-mono text-xs font-bold bg-butter border-2 border-ink px-3 py-1 rounded-lg">
                6 FORM + MODE 0% BATERAI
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
                      {unlocked ? '✓ TERBUKA' : `TERKUNCI · ${s.minChecks * 2} CENTANG`}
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
            isSheetsConnected={isSheetsConnected}
            onTestConnect={testAndConnectSheets}
            onSyncAll={syncAllToSheets}
            onPull={pullFromSheets}
            onExportWorkbook={exportFullWorkbook}
            onExportCsv={exportHabitsCsv}
            onExportJson={exportJson}
            onImportJson={importJson}
            onResetDemo={resetDemoData}
          />
        )}
      </main>

      {/* Clean Minimal Personal Footer */}
      <footer className="border-t-[2.5px] border-ink bg-ink text-white py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono">
          <span className="text-white/80">
            🐾 HABBIES — PERSONAL DAILY HABIT TRACKER (SYNCED WITH GOOGLE DRIVE &amp; SHEETS)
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
