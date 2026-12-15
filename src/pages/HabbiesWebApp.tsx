import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BatteryLow,
  CalendarHeart,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  FileSpreadsheet,
  Flame,
  LayoutDashboard,
  ListChecks,
  Plus,
  RotateCcw,
  Sparkles,
  Target,
  Trash2,
  Trophy,
  Upload,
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
import {
  HabitCategory,
  formatDateKey,
  getLastNDays,
  useHabbiesStore,
} from '../hooks/useHabbiesStore';

type AppTab = 'dashboard' | 'habits' | 'mood' | 'resolutions' | 'gallery';

interface HabbiesWebAppProps {
  onBackToLanding: () => void;
}

const CATEGORIES: HabitCategory[] = [
  'Kesehatan',
  'Produktivitas',
  'Belajar',
  'Mindfulness',
  'Finansial',
];

const EMOJI_PRESETS = ['💧', '🏃', '📖', '💻', '🌙', '🧘', '🥗', '💰', '✍️', '🎯', '🎸', '🧹'];
const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export const HabbiesWebApp: React.FC<HabbiesWebAppProps> = ({ onBackToLanding }) => {
  const {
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
  } = useHabbiesStore();

  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [editingName, setEditingName] = useState(false);
  const [previewMelted, setPreviewMelted] = useState(false);

  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitIcon, setNewHabitIcon] = useState('⚡');
  const [newHabitCat, setNewHabitCat] = useState<HabitCategory>('Produktivitas');

  const [calMonth, setCalMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedMoodDate, setSelectedMoodDate] = useState(stats.todayKey);
  const selectedMoodEntry = data.moods[selectedMoodDate];
  const [draftMood, setDraftMood] = useState<MoodId>(selectedMoodEntry?.mood ?? 'senang');
  const [draftNote, setDraftNote] = useState<string>(selectedMoodEntry?.note ?? '');
  const [moodSavedToast, setMoodSavedToast] = useState(false);

  const [newResTitle, setNewResTitle] = useState('');
  const [newResWhy, setNewResWhy] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [backupNotice, setBackupNotice] = useState<string | null>(null);

  const daysLeft2027 = getDaysUntil2027WIB();
  const last7Days = getLastNDays(7);
  const overallStageInfo = getStageInfo(stats.overallStage);
  const showMelted = stats.isMochiSulking || previewMelted;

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

  const handleCreateHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    addHabit(newHabitName, newHabitIcon, newHabitCat);
    setNewHabitName('');
  };

  const handleCreateResolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResTitle.trim()) return;
    addResolution(newResTitle, newResWhy);
    setNewResTitle('');
    setNewResWhy('');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importJson(String(reader.result || ''));
      setBackupNotice(
        ok
          ? 'Backup JSON berhasil dipulihkan!'
          : 'File JSON tidak valid. Pastikan memakai file hasil export Habbies.'
      );
      setTimeout(() => setBackupNotice(null), 3500);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const year = calMonth.getFullYear();
  const month = calMonth.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = calMonth.toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric',
  });

  const navTabs: { id: AppTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'habits', label: 'Habit Tracker', icon: <ListChecks className="w-4 h-4" /> },
    { id: 'mood', label: 'Kalender Mood', icon: <CalendarHeart className="w-4 h-4" /> },
    { id: 'resolutions', label: 'Resolusi 2027', icon: <Target className="w-4 h-4" /> },
    { id: 'gallery', label: 'Galeri & Backup', icon: <Sparkles className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-notebook-grid text-ink pb-16">
      {/* Top Game-HUD App Header */}
      <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-md border-b-[2.5px] border-ink px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToLanding}
              className="pop-btn pop-btn-white px-3 py-1.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Beranda</span>
            </button>
            <div className="flex items-center gap-2">
              <KikoMoodSticker mood="luar-biasa" size={36} />
              <div className="leading-none">
                <div className="font-display font-extrabold text-base sm:text-lg text-ink flex items-center gap-1.5">
                  <span>Habbies Web App</span>
                  <span className="font-mono text-[10px] bg-matcha text-white border border-ink px-1.5 py-0.5 rounded">
                    LIVE
                  </span>
                </div>
                <div className="font-mono text-[10px] font-bold text-slateink mt-0.5">
                  AUTO-SAVE LOCALSTORAGE AKTIF
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {daysLeft2027 > 0 && (
              <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-xs font-bold bg-butter border-2 border-ink text-ink px-3 py-1 rounded-lg">
                ⏳ H-{daysLeft2027} KE 2027
              </span>
            )}
            <a
              href={SITE_CONFIG.links.lynkCheckout}
              target="_blank"
              rel="noopener noreferrer"
              className="pop-btn pop-btn-tangerine px-3.5 py-1.5 text-xs sm:text-sm inline-flex items-center gap-1"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span className="hidden sm:inline">Versi Google Sheets</span>
              <span className="sm:hidden">Sheets</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Workspace Tab Switcher */}
        <div className="max-w-7xl mx-auto mt-3 flex items-center gap-2 overflow-x-auto pb-1">
          {navTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 px-4 py-2 rounded-xl font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 border-2 border-ink transition-all ${
                  active
                    ? 'bg-butter text-ink shadow-[3px_3px_0_#16192C]'
                    : 'bg-white text-slateink hover:bg-butter-soft hover:text-ink'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-6 sm:pt-8">
        {/* ===================================================================
         * TAB 1: DASHBOARD
         * =================================================================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Greeting Card */}
            <div className="sticker-card p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs font-bold uppercase text-cobalt">
                  {new Date().toLocaleDateString('id-ID', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </div>
                <div className="mt-1 flex items-center gap-2 flex-wrap">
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
                      className="font-display font-extrabold text-2xl sm:text-3xl text-cobalt bg-butter-soft border-2 border-ink rounded-xl px-2.5 py-0.5 focus:outline-none w-56"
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
                  Klik kotak namamu untuk mengedit sapaan. Hari ini{' '}
                  <strong className="text-ink">
                    {stats.todayDoneCount}/{data.habits.length}
                  </strong>{' '}
                  aktivitas sudah tercentang.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPreviewMelted((v) => !v)}
                className={`pop-btn px-4 py-2 text-xs inline-flex items-center gap-1.5 self-start sm:self-center ${
                  previewMelted ? 'pop-btn-tangerine' : 'pop-btn-white'
                }`}
              >
                <BatteryLow className="w-4 h-4" />
                <span>{previewMelted ? 'Bangunkan Kiko Lagi' : 'Test Mode Meleleh 0%'}</span>
              </button>
            </div>

            {/* 4 Colored Neo-Sticker KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="sticker-card-sm p-4 bg-tangerine-soft flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-tangerine border-2 border-ink flex items-center justify-center text-white">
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
                <div className="w-11 h-11 rounded-xl bg-butter border-2 border-ink flex items-center justify-center text-ink">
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
                <div className="w-11 h-11 rounded-xl bg-matcha border-2 border-ink flex items-center justify-center text-white">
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
                <div className="w-11 h-11 rounded-xl bg-cobalt border-2 border-ink flex items-center justify-center text-white">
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

            <div className="grid lg:grid-cols-12 gap-6">
              {/* Main Kiko Companion Card */}
              <div
                className="lg:col-span-5 sticker-card p-6 flex flex-col items-center text-center justify-between transition-colors"
                style={{ backgroundColor: showMelted ? '#FFE4D9' : overallStageInfo.cardBg }}
              >
                <span className="font-mono text-xs font-bold bg-white border-2 border-ink px-3 py-1 rounded-lg shadow-[2px_2px_0_#16192C]">
                  {showMelted
                    ? '🪫 KIKO MELELEH · BATERAI 0%'
                    : `${overallStageInfo.badge} · ${overallStageInfo.name.toUpperCase()}`}
                </span>

                <div className="my-4">
                  <KikoCatRig
                    stage={stats.overallStage}
                    variant={showMelted ? 'melted' : 'evolution'}
                    size={220}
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

              {/* Today's Checklist + 7-Day Activity Bar */}
              <div className="lg:col-span-7 space-y-6">
                <div className="sticker-card p-6 bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display font-extrabold text-xl text-ink">
                      Ceklis Aktivitas Hari Ini
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('habits')}
                      className="font-mono text-xs font-bold text-cobalt hover:underline"
                    >
                      KELOLA HABIT →
                    </button>
                  </div>

                  {data.habits.length === 0 ? (
                    <div className="text-center py-8 text-sm font-bold text-slateink">
                      Belum ada habit. Buka tab Habit Tracker untuk menambah aktivitas pertamamu!
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {data.habits.map((h) => {
                        const isDone = Boolean(h.logs[stats.todayKey]);
                        const checks = Object.values(h.logs).filter(Boolean).length;
                        const lvl = getStageFromChecks(checks);
                        return (
                          <button
                            key={h.id}
                            type="button"
                            onClick={() => {
                              toggleHabitDate(h.id, stats.todayKey);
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
                                  isDone
                                    ? 'bg-matcha text-white'
                                    : 'bg-white text-transparent'
                                }`}
                              >
                                <Check className="w-4 h-4 stroke-[3.5]" />
                              </span>
                              <span className="text-lg shrink-0">{h.icon}</span>
                              <span
                                className={`font-bold text-sm sm:text-base truncate ${
                                  isDone ? 'line-through text-slateink' : 'text-ink'
                                }`}
                              >
                                {h.name}
                              </span>
                            </div>
                            <span className="font-mono text-[11px] font-bold bg-butter border-2 border-ink px-2 py-0.5 rounded-lg shrink-0">
                              LV.0{lvl}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 7-Day Activity Bar Chart */}
                <div className="sticker-card p-6 bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display font-extrabold text-lg text-ink">
                      Grafik Aktivitas 7 Hari Terakhir
                    </h2>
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
         * TAB 2: HABIT TRACKER (FULL CRUD + 7-DAY MATRIX)
         * =================================================================== */}
        {activeTab === 'habits' && (
          <div className="space-y-6">
            <form onSubmit={handleCreateHabit} className="sticker-card p-5 sm:p-6 bg-white">
              <h2 className="font-display font-extrabold text-xl text-ink mb-4">
                Tambah Aktivitas Baru
              </h2>
              <div className="grid sm:grid-cols-12 gap-3">
                <div className="sm:col-span-6">
                  <label className="block font-mono text-[11px] font-bold text-slateink mb-1">
                    NAMA AKTIVITAS
                  </label>
                  <input
                    type="text"
                    required
                    value={newHabitName}
                    onChange={(e) => setNewHabitName(e.target.value)}
                    placeholder="Contoh: Meditasi 10 menit, Belajar desain..."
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
                <div className="sm:col-span-3 flex items-end">
                  <button
                    type="submit"
                    className="pop-btn pop-btn-tangerine w-full py-2.5 px-4 text-sm inline-flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Habit</span>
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

            <div className="sticker-card overflow-hidden bg-white">
              <div className="p-5 border-b-[2.5px] border-ink flex flex-wrap items-center justify-between gap-2 bg-butter-soft">
                <div>
                  <h2 className="font-display font-extrabold text-xl text-ink">
                    Matriks Habit 7 Hari + Kiko per Baris
                  </h2>
                  <p className="text-xs font-bold text-slateink">
                    Centang kotak tanggal untuk menaikkan level Kiko pada masing-masing habit!
                  </p>
                </div>
                <span className="font-mono text-xs font-bold bg-white border-2 border-ink px-3 py-1 rounded-lg">
                  {data.habits.length} AKTIVITAS AKTIF
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="bg-paper font-mono text-xs text-ink border-b-2 border-ink">
                      <th className="py-3 px-4">AKTIVITAS</th>
                      <th className="py-3 px-3 text-center">EVOLUSI KIKO</th>
                      {last7Days.map((d) => (
                        <th key={d.key} className="py-3 px-2 text-center">
                          <div className={d.isToday ? 'text-tangerine-deep' : 'text-slateink'}>
                            {d.shortDay}
                          </div>
                          <div className={d.isToday ? 'text-tangerine-deep font-black' : ''}>
                            {d.dayNum}
                          </div>
                        </th>
                      ))}
                      <th className="py-3 px-3 text-center">HAPUS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-ink/10">
                    {data.habits.map((h) => {
                      const checks = Object.values(h.logs).filter(Boolean).length;
                      const stage = getStageFromChecks(checks);
                      const info = getStageInfo(stage);
                      return (
                        <tr key={h.id} className="hover:bg-paper/70">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2.5">
                              <span className="text-xl">{h.icon}</span>
                              <div>
                                <div className="font-bold text-sm text-ink">{h.name}</div>
                                <span className="font-mono text-[10px] font-bold bg-cobalt-soft border border-ink px-2 py-0.5 rounded">
                                  {h.category} · {checks}x
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-2 px-3 text-center">
                            <div
                              className="inline-flex items-center gap-1.5 border-2 border-ink rounded-xl px-2.5 py-1"
                              style={{ backgroundColor: info.cardBg }}
                            >
                              <KikoCatRig stage={stage} size={34} />
                              <div className="text-left leading-tight">
                                <div className="font-mono text-[10px] font-bold text-ink">
                                  {info.badge}
                                </div>
                                <div className="text-[10px] font-bold text-slateink">
                                  {info.name}
                                </div>
                              </div>
                            </div>
                          </td>
                          {last7Days.map((d) => {
                            const checked = Boolean(h.logs[d.key]);
                            return (
                              <td key={d.key} className="py-3 px-2 text-center">
                                <button
                                  type="button"
                                  aria-label={`Centang ${h.name} tanggal ${d.key}`}
                                  onClick={() => toggleHabitDate(h.id, d.key)}
                                  className={`w-8 h-8 rounded-lg border-2 border-ink inline-flex items-center justify-center transition-all ${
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
                            <button
                              type="button"
                              onClick={() => deleteHabit(h.id)}
                              aria-label={`Hapus ${h.name}`}
                              className="p-2 rounded-lg text-slateink hover:text-tangerine-deep hover:bg-tangerine-soft transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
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
                Stiker Mood &amp; Catatan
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

              <button
                type="submit"
                className="pop-btn pop-btn-cobalt w-full mt-4 py-3 text-sm"
              >
                {moodSavedToast ? '✓ Mood Tersimpan!' : 'Simpan Mood Hari Ini'}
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
                const stage = Math.min(6, Math.max(1, Math.ceil(doneMonths / 2) + (doneMonths > 0 ? 1 : 0))) as CatStage;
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
         * TAB 5: GALERI KIKO & BACKUP
         * =================================================================== */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="sticker-card p-6 bg-white">
              <div className="mb-5">
                <h2 className="font-display font-extrabold text-2xl text-ink">
                  Galeri Koleksi Form Kiko
                </h2>
                <p className="text-sm font-semibold text-slateink">
                  Level Kiko utamamu saat ini:{' '}
                  <strong className="text-cobalt">
                    {overallStageInfo.badge} — {overallStageInfo.name}
                  </strong>
                </p>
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

            <div className="grid md:grid-cols-2 gap-6">
              <div className="sticker-card p-6 bg-white">
                <h3 className="font-display font-extrabold text-xl text-ink">
                  Backup &amp; Export ke Google Sheets
                </h3>
                <p className="mt-1 text-sm font-semibold text-slateink">
                  Simpan cadangan JSON atau export CSV untuk langsung dibuka di Google Sheets.
                </p>

                {backupNotice && (
                  <div className="mt-3 p-3 rounded-xl bg-matcha-soft border-2 border-ink text-xs font-extrabold text-ink">
                    {backupNotice}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={exportHabitsCsv}
                    className="pop-btn pop-btn-matcha px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Export CSV (Sheets)</span>
                  </button>

                  <button
                    type="button"
                    onClick={exportJson}
                    className="pop-btn pop-btn-white px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>Backup JSON</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="pop-btn pop-btn-white px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Restore JSON</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json"
                    onChange={handleImportFile}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={resetDemoData}
                    className="px-4 py-2.5 rounded-xl border-2 border-ink/30 text-xs font-bold text-slateink hover:text-tangerine-deep hover:border-ink inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Data Awal</span>
                  </button>
                </div>
              </div>

              <div className="sticker-card p-6 bg-butter flex flex-col justify-between">
                <div>
                  <span className="inline-flex font-mono text-xs font-bold bg-white border-2 border-ink px-2.5 py-0.5 rounded-lg mb-3">
                    📊 GOOGLE SHEETS 2027 PASS
                  </span>
                  <h3 className="font-display font-extrabold text-xl text-ink">
                    Mau juga versi Google Sheets lengkap di Drive pribadimu?
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-ink/80">
                    Lengkap 12 bulan 2027, rumus otomatis, dan custom menu Apps Script. Sekali bayar{' '}
                    {SITE_CONFIG.pricing.currentPrice}.
                  </p>
                </div>

                <a
                  href={SITE_CONFIG.links.lynkCheckout}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pop-btn pop-btn-tangerine mt-5 py-3 px-5 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Ambil via Lynk.id · {SITE_CONFIG.pricing.currentPrice}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
