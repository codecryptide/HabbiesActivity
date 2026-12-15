import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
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
  CloudRain,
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
import { MochiCatRig, MochiMoodFace } from '../components/cat/MochiCatRig';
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
  const [previewSulking, setPreviewSulking] = useState(false);

  // Add Habit form state
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitIcon, setNewHabitIcon] = useState('✨');
  const [newHabitCat, setNewHabitCat] = useState<HabitCategory>('Produktivitas');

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

  // Add Resolution form state
  const [newResTitle, setNewResTitle] = useState('');
  const [newResWhy, setNewResWhy] = useState('');

  // Backup feedback
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [backupNotice, setBackupNotice] = useState<string | null>(null);

  const daysLeft2027 = getDaysUntil2027WIB();
  const last7Days = getLastNDays(7);
  const overallStageInfo = getStageInfo(stats.overallStage);
  const showSulking = stats.isMochiSulking || previewSulking;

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

  // Build calendar cells for current month
  const year = calMonth.getFullYear();
  const month = calMonth.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay(); // 0=Sun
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
    <div className="min-h-screen bg-dot-grid text-cocoa pb-16">
      {/* Top App Bar */}
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b-2 border-line px-4 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToLanding}
              className="hab-btn-cream px-3 py-1.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Beranda</span>
            </button>
            <div className="flex items-center gap-2">
              <MochiMoodFace mood="senang" size={34} />
              <div className="leading-tight">
                <div className="font-display font-bold text-base sm:text-lg text-cocoa">
                  Habbies Web App
                </div>
                <div className="text-[11px] font-bold text-mint-dark">
                  Auto-save lokal aktif
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {daysLeft2027 > 0 && (
              <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-extrabold bg-gold-soft border border-gold/60 text-cocoa px-3 py-1.5 rounded-full">
                ⏳ {daysLeft2027} hari ke 2027
              </span>
            )}
            <a
              href={SITE_CONFIG.links.lynkCheckout}
              target="_blank"
              rel="noopener noreferrer"
              className="hab-btn-primary px-3.5 py-1.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Versi Google Sheets</span>
              <span className="sm:hidden">Sheets</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Workspace Navigation Tabs */}
        <div className="max-w-6xl mx-auto mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
          {navTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 px-4 py-2 rounded-full font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 border-2 transition-all ${
                  active
                    ? 'bg-berry text-white border-berry-dark shadow-[0_3px_0_#96304B]'
                    : 'bg-white text-muted border-line hover:border-peach hover:text-cocoa'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-6 sm:pt-8">
        {/* ===================================================================
         * TAB 1: DASHBOARD
         * =================================================================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Greeting Row */}
            <div className="hab-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-berry">
                  {new Date().toLocaleDateString('id-ID', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </div>
                <div className="mt-1 flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-bold text-2xl sm:text-3xl text-cocoa">
                    Hai,{' '}
                  </h1>
                  {editingName ? (
                    <input
                      type="text"
                      value={data.userName}
                      onChange={(e) => setUserName(e.target.value)}
                      onBlur={() => setEditingName(false)}
                      onKeyDown={(e) => e.key === 'Enter' && setEditingName(false)}
                      autoFocus
                      className="font-display font-bold text-2xl sm:text-3xl text-berry bg-soft border-2 border-berry rounded-xl px-2.5 py-0.5 focus:outline-none w-56"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEditingName(true)}
                      title="Klik untuk ganti namamu"
                      className="font-display font-bold text-2xl sm:text-3xl text-berry hover:underline decoration-wavy"
                    >
                      {data.userName}!
                    </button>
                  )}
                </div>
                <p className="text-xs sm:text-sm font-bold text-muted mt-1">
                  Klik namamu untuk mengubah sapaan. Hari ini{' '}
                  <strong className="text-cocoa">
                    {stats.todayDoneCount}/{data.habits.length}
                  </strong>{' '}
                  aktivitas sudah tercentang.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPreviewSulking((v) => !v)}
                className={`px-3.5 py-2 rounded-full text-xs font-extrabold border-2 inline-flex items-center gap-1.5 self-start sm:self-center transition-colors ${
                  previewSulking
                    ? 'bg-sky-soft border-sky text-sky-dark'
                    : 'bg-cream border-line text-muted hover:border-peach'
                }`}
              >
                <CloudRain className="w-4 h-4" />
                <span>{previewSulking ? 'Kembalikan Mochi Ceria' : 'Test Mode Ngambek'}</span>
              </button>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="hab-card-sm p-4 flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-soft border-2 border-peach flex items-center justify-center text-berry">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-2xl text-cocoa">
                    {stats.currentStreak} hari
                  </div>
                  <div className="text-xs font-bold text-muted">Streak Aktif</div>
                </div>
              </div>

              <div className="hab-card-sm p-4 flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gold-soft border-2 border-gold/60 flex items-center justify-center text-gold-dark">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-2xl text-cocoa">
                    {stats.bestStreak} hari
                  </div>
                  <div className="text-xs font-bold text-muted">Best Streak</div>
                </div>
              </div>

              <div className="hab-card-sm p-4 flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-mint-soft border-2 border-mint/60 flex items-center justify-center text-mint-dark">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <div>
                  <div className="font-display font-bold text-2xl text-cocoa">
                    {stats.totalCheckmarks}
                  </div>
                  <div className="text-xs font-bold text-muted">Total Centang</div>
                </div>
              </div>

              <div className="hab-card-sm p-4 flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-sky-soft border-2 border-sky/60 flex items-center justify-center text-sky-dark">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-2xl text-cocoa">
                    {stats.weeklyConsistencyPct}%
                  </div>
                  <div className="text-xs font-bold text-muted">Konsistensi 7 Hari</div>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-6">
              {/* Main Mochi Companion Card */}
              <div
                className={`lg:col-span-5 hab-card p-6 flex flex-col items-center text-center justify-between ${
                  showSulking ? 'bg-gradient-to-b from-white to-sky-soft' : ''
                }`}
              >
                <span className="hab-chip">
                  {showSulking
                    ? '🌧️ Mochi sedang ngambek!'
                    : `🐾 ${overallStageInfo.badge} · ${overallStageInfo.name}`}
                </span>

                <div className="my-4">
                  <MochiCatRig
                    stage={stats.overallStage}
                    variant={showSulking ? 'sulking' : 'evolution'}
                    size={215}
                  />
                </div>

                <p className="text-sm font-bold text-muted max-w-xs">
                  {showSulking
                    ? 'Belum ada centang selama 3 hari! Centang 1 aktivitas hari ini supaya Mochi ceria lagi.'
                    : overallStageInfo.description}
                </p>

                <div className="w-full mt-5 bg-cream border-2 border-line rounded-2xl p-3.5">
                  <div className="flex justify-between text-xs font-extrabold text-cocoa mb-1.5">
                    <span>Progres menuju Royal Mochi</span>
                    <span className="text-berry">
                      {Math.round((stats.overallStage / 6) * 100)}%
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-white border border-line overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-mint via-gold to-berry transition-all duration-500"
                      style={{ width: `${(stats.overallStage / 6) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Today's Quick Checklist + 7-Day Activity Bar */}
              <div className="lg:col-span-7 space-y-6">
                <div className="hab-card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display font-bold text-xl text-cocoa">
                      Ceklis Aktivitas Hari Ini
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('habits')}
                      className="text-xs font-extrabold text-berry hover:underline"
                    >
                      Kelola Habit →
                    </button>
                  </div>

                  {data.habits.length === 0 ? (
                    <div className="text-center py-8 text-sm font-bold text-muted">
                      Belum ada habit. Klik tab Habit Tracker untuk menambah aktivitas pertamamu!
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
                              if (previewSulking) setPreviewSulking(false);
                            }}
                            className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border-2 transition-all ${
                              isDone
                                ? 'bg-mint-soft/80 border-mint shadow-[0_3px_0_#6AB894]'
                                : 'bg-cream/65 border-line hover:border-peach'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 ${
                                  isDone
                                    ? 'bg-mint border-mint-dark text-white'
                                    : 'bg-white border-line text-transparent'
                                }`}
                              >
                                <Check className="w-4 h-4 stroke-[3]" />
                              </span>
                              <span className="text-lg shrink-0">{h.icon}</span>
                              <span
                                className={`font-bold text-sm sm:text-base truncate ${
                                  isDone ? 'line-through text-muted' : 'text-cocoa'
                                }`}
                              >
                                {h.name}
                              </span>
                            </div>
                            <span className="text-[11px] font-extrabold text-berry bg-white border border-peach px-2.5 py-0.5 rounded-full shrink-0">
                              Lv.{lvl}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 7-Day Consistency Chart */}
                <div className="hab-card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display font-bold text-lg text-cocoa">
                      Grafik Aktivitas 7 Hari Terakhir
                    </h2>
                    <span className="text-xs font-extrabold text-mint-dark bg-mint-soft px-2.5 py-1 rounded-full">
                      Rata-rata {stats.weeklyConsistencyPct}%
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-2 items-end h-36 pt-3">
                    {stats.dailyRates.map((d) => (
                      <div key={d.key} className="flex flex-col items-center gap-1.5 h-full justify-end">
                        <span className="text-[10px] font-extrabold text-muted">{d.pct}%</span>
                        <div className="w-full flex-1 bg-cream rounded-xl border border-line flex items-end overflow-hidden p-0.5">
                          <div
                            className={`w-full rounded-lg transition-all duration-500 ${
                              d.isToday
                                ? 'bg-gradient-to-t from-berry to-gold'
                                : 'bg-gradient-to-t from-mint to-mint/70'
                            }`}
                            style={{ height: `${Math.max(8, d.pct)}%` }}
                          />
                        </div>
                        <span
                          className={`text-[11px] font-extrabold ${
                            d.isToday ? 'text-berry' : 'text-muted'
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
            {/* Add Habit Form */}
            <form onSubmit={handleCreateHabit} className="hab-card p-5 sm:p-6">
              <h2 className="font-display font-bold text-xl text-cocoa mb-4">
                Tambah Aktivitas Baru
              </h2>
              <div className="grid sm:grid-cols-12 gap-3">
                <div className="sm:col-span-6">
                  <label className="block text-xs font-extrabold text-muted mb-1">
                    Nama Habit / Aktivitas
                  </label>
                  <input
                    type="text"
                    required
                    value={newHabitName}
                    onChange={(e) => setNewHabitName(e.target.value)}
                    placeholder="Contoh: Meditasi 10 menit, Belajar Inggris..."
                    className="w-full rounded-2xl border-2 border-line bg-cream/60 px-4 py-2.5 text-sm font-bold text-cocoa focus:outline-none focus:border-berry"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-extrabold text-muted mb-1">
                    Kategori
                  </label>
                  <select
                    value={newHabitCat}
                    onChange={(e) => setNewHabitCat(e.target.value as HabitCategory)}
                    className="w-full rounded-2xl border-2 border-line bg-cream/60 px-3 py-2.5 text-sm font-bold text-cocoa focus:outline-none focus:border-berry"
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
                    className="hab-btn-primary w-full py-2.5 px-4 text-sm font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Habit</span>
                  </button>
                </div>
              </div>

              {/* Emoji Icon Picker */}
              <div className="mt-3 flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-extrabold text-muted mr-1">Ikon:</span>
                {EMOJI_PRESETS.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setNewHabitIcon(em)}
                    className={`w-8 h-8 rounded-xl border-2 text-base flex items-center justify-center transition-all ${
                      newHabitIcon === em
                        ? 'bg-soft border-berry scale-110'
                        : 'bg-white border-line hover:border-peach'
                    }`}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </form>

            {/* 7-Day Interactive Habit Matrix */}
            <div className="hab-card overflow-hidden">
              <div className="p-5 border-b-2 border-line flex flex-wrap items-center justify-between gap-2 bg-soft/50">
                <div>
                  <h2 className="font-display font-bold text-xl text-cocoa">
                    Matriks Habit 7 Hari + Mochi per Aktivitas
                  </h2>
                  <p className="text-xs font-bold text-muted">
                    Klik kotak tanggal untuk mencentang. Makin banyak centang, Mochi tiap baris makin naik level!
                  </p>
                </div>
                <span className="text-xs font-extrabold bg-white border border-peach text-berry px-3 py-1 rounded-full">
                  {data.habits.length} Aktivitas Aktif
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="bg-cream text-xs font-extrabold text-cocoa border-b-2 border-line">
                      <th className="py-3 px-4">Aktivitas</th>
                      <th className="py-3 px-3 text-center">Evolusi Mochi</th>
                      {last7Days.map((d) => (
                        <th key={d.key} className="py-3 px-2 text-center">
                          <div className={d.isToday ? 'text-berry' : 'text-muted'}>
                            {d.shortDay}
                          </div>
                          <div className={`text-[11px] ${d.isToday ? 'text-berry font-black' : ''}`}>
                            {d.dayNum}
                          </div>
                        </th>
                      ))}
                      <th className="py-3 px-3 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {data.habits.map((h) => {
                      const checks = Object.values(h.logs).filter(Boolean).length;
                      const stage = getStageFromChecks(checks);
                      const info = getStageInfo(stage);
                      return (
                        <tr key={h.id} className="hover:bg-cream/50 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2.5">
                              <span className="text-xl">{h.icon}</span>
                              <div>
                                <div className="font-bold text-sm text-cocoa">{h.name}</div>
                                <span className="text-[10px] font-extrabold uppercase tracking-wide text-muted bg-soft px-2 py-0.5 rounded-full">
                                  {h.category} · {checks}x
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-2 px-3 text-center">
                            <div className="inline-flex items-center gap-1.5 bg-soft border border-peach rounded-full px-2.5 py-1">
                              <MochiCatRig stage={stage} size={34} />
                              <div className="text-left leading-tight">
                                <div className="text-[11px] font-extrabold text-berry">
                                  {info.badge}
                                </div>
                                <div className="text-[10px] font-bold text-muted">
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
                                  className={`w-8 h-8 rounded-xl border-2 inline-flex items-center justify-center transition-all ${
                                    checked
                                      ? 'bg-mint border-mint-dark text-white scale-105 shadow-[0_3px_0_#428B69]'
                                      : 'bg-white border-line text-transparent hover:border-peach'
                                  }`}
                                >
                                  <Check className="w-4 h-4 stroke-[3]" />
                                </button>
                              </td>
                            );
                          })}
                          <td className="py-3 px-3 text-center">
                            <button
                              type="button"
                              onClick={() => deleteHabit(h.id)}
                              aria-label={`Hapus ${h.name}`}
                              className="p-2 rounded-xl text-muted hover:text-berry hover:bg-soft transition-colors"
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
            {/* Mood Picker Form */}
            <form
              onSubmit={handleSaveMood}
              className="lg:col-span-5 hab-card p-6 transition-colors"
              style={{ backgroundColor: getMoodInfo(draftMood).softBg }}
            >
              <span className="inline-flex items-center gap-1.5 bg-white border-2 border-line rounded-full px-3 py-1 text-xs font-extrabold text-cocoa mb-3">
                📅 Tanggal: {selectedMoodDate}
              </span>
              <h2 className="font-display font-bold text-2xl text-cocoa">
                Catat Mood &amp; Refleksi
              </h2>

              <div className="my-5 flex flex-col items-center">
                <div className="w-28 h-28 rounded-full bg-white border-4 border-white shadow-[0_6px_0_rgba(74,53,47,0.08)] flex items-center justify-center">
                  <MochiMoodFace mood={draftMood} size={96} />
                </div>
                <div className="mt-3 font-display font-bold text-xl text-cocoa">
                  {getMoodInfo(draftMood).label}
                </div>
              </div>

              <div className="grid grid-cols-5 gap-1.5 mb-4">
                {SITE_CONFIG.moods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDraftMood(m.id)}
                    className={`flex flex-col items-center p-1.5 rounded-2xl border-2 transition-all ${
                      draftMood === m.id
                        ? 'bg-white border-cocoa -translate-y-1 shadow-[0_3px_0_#4A352F]'
                        : 'bg-white/70 border-white hover:bg-white'
                    }`}
                  >
                    <MochiMoodFace mood={m.id} size={34} />
                    <span className="mt-1 text-[10px] font-extrabold text-cocoa text-center leading-tight">
                      {m.label}
                    </span>
                  </button>
                ))}
              </div>

              <label className="block text-xs font-extrabold text-cocoa mb-1">
                Catatan Singkat Hari Ini (Opsional)
              </label>
              <textarea
                rows={3}
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                placeholder="Apa momen kecil yang kamu syukuri hari ini?"
                className="w-full rounded-2xl border-2 border-line bg-white px-3.5 py-2.5 text-sm font-bold text-cocoa focus:outline-none focus:border-berry"
              />

              <button
                type="submit"
                className="hab-btn-primary w-full mt-4 py-3 text-sm font-bold"
              >
                {moodSavedToast ? '✓ Mood Tersimpan!' : 'Simpan Mood Hari Ini'}
              </button>
            </form>

            {/* Monthly Calendar Grid */}
            <div className="lg:col-span-7 hab-card p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-bold text-xl sm:text-2xl text-cocoa capitalize">
                  {monthName}
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Bulan sebelumnya"
                    onClick={() => setCalMonth(new Date(year, month - 1, 1))}
                    className="w-9 h-9 rounded-full bg-cream border-2 border-line flex items-center justify-center hover:border-berry"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Bulan berikutnya"
                    onClick={() => setCalMonth(new Date(year, month + 1, 1))}
                    className="w-9 h-9 rounded-full bg-cream border-2 border-line flex items-center justify-center hover:border-berry"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-xs font-extrabold text-muted mb-2">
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
                      className={`min-h-[68px] rounded-2xl border-2 p-1.5 flex flex-col items-center justify-between transition-all ${
                        isSelected
                          ? 'border-berry bg-soft shadow-[0_3px_0_#C84B6B]'
                          : isToday
                          ? 'border-gold bg-gold-soft/50'
                          : 'border-line bg-cream/40 hover:border-peach'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-extrabold ${
                          isSelected ? 'text-berry' : 'text-cocoa'
                        }`}
                      >
                        {dayNum}
                      </span>
                      {entry ? (
                        <MochiMoodFace mood={entry.mood} size={32} />
                      ) : (
                        <span className="text-[10px] font-bold text-line">•</span>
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
            <form onSubmit={handleCreateResolution} className="hab-card p-6">
              <h2 className="font-display font-bold text-xl text-cocoa mb-4">
                Tambah Resolusi 2027
              </h2>
              <div className="grid sm:grid-cols-12 gap-3">
                <div className="sm:col-span-5">
                  <label className="block text-xs font-extrabold text-muted mb-1">
                    Target / Resolusi
                  </label>
                  <input
                    type="text"
                    required
                    value={newResTitle}
                    onChange={(e) => setNewResTitle(e.target.value)}
                    placeholder="Contoh: Lulus sertifikasi, Lari 5K..."
                    className="w-full rounded-2xl border-2 border-line bg-cream/60 px-4 py-2.5 text-sm font-bold text-cocoa focus:outline-none focus:border-berry"
                  />
                </div>
                <div className="sm:col-span-5">
                  <label className="block text-xs font-extrabold text-muted mb-1">
                    Kenapa ini penting?
                  </label>
                  <input
                    type="text"
                    value={newResWhy}
                    onChange={(e) => setNewResWhy(e.target.value)}
                    placeholder="Alasan personal yang bikin kamu semangat..."
                    className="w-full rounded-2xl border-2 border-line bg-cream/60 px-4 py-2.5 text-sm font-bold text-cocoa focus:outline-none focus:border-berry"
                  />
                </div>
                <div className="sm:col-span-2 flex items-end">
                  <button
                    type="submit"
                    className="hab-btn-primary w-full py-2.5 px-4 text-sm font-bold inline-flex items-center justify-center gap-1"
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
                  <div key={res.id} className="hab-card p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-soft border-2 border-peach flex items-center justify-center shrink-0">
                          <MochiCatRig stage={stage} size={62} />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-xl text-cocoa">
                            {res.title}
                          </h3>
                          <p className="text-xs sm:text-sm font-semibold text-muted mt-0.5">
                            💡 {res.why}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <span className="font-display font-bold text-lg text-berry bg-soft border border-peach px-3 py-1 rounded-full">
                          {pct}% ({doneMonths}/12)
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteResolution(res.id)}
                          aria-label={`Hapus resolusi ${res.title}`}
                          className="p-2 rounded-xl text-muted hover:text-berry hover:bg-soft"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 h-3 rounded-full bg-cream border border-line overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-mint via-gold to-berry transition-all duration-300"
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
                            className={`py-2 rounded-xl border-2 text-xs font-extrabold transition-all ${
                              checked
                                ? 'bg-mint border-mint-dark text-white shadow-[0_3px_0_#428B69]'
                                : 'bg-cream/70 border-line text-muted hover:border-peach'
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
         * TAB 5: GALERI MOCHI & BACKUP / GOOGLE SHEETS INTEROP
         * =================================================================== */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="hab-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div>
                  <h2 className="font-display font-bold text-2xl text-cocoa">
                    Galeri Evolusi Mochi
                  </h2>
                  <p className="text-sm font-semibold text-muted">
                    Level Mochi utamamu saat ini:{' '}
                    <strong className="text-berry">
                      {overallStageInfo.badge} — {overallStageInfo.name}
                    </strong>
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SITE_CONFIG.evolutionStages.map((s) => {
                  const unlocked = stats.overallStage >= s.level;
                  return (
                    <div
                      key={s.level}
                      className={`rounded-2xl border-2 p-5 text-center transition-all ${
                        unlocked
                          ? 'bg-white border-peach shadow-[0_5px_0_#FFD1B8]'
                          : 'bg-cream/60 border-line opacity-70'
                      }`}
                    >
                      <div className="flex justify-center">
                        <MochiCatRig stage={s.level} size={135} />
                      </div>
                      <span
                        className={`inline-block mt-2 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                          unlocked
                            ? 'bg-mint-soft text-mint-dark'
                            : 'bg-line/70 text-muted'
                        }`}
                      >
                        {unlocked ? '✓ Terbuka' : `Terkunci · ${s.minChecks * 2} total centang`}
                      </span>
                      <h3 className="mt-2 font-display font-bold text-lg text-cocoa">
                        {s.badge}: {s.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-muted">{s.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Backup + Google Sheets Bridge */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="hab-card p-6">
                <h3 className="font-display font-bold text-xl text-cocoa">
                  Backup &amp; Export Data
                </h3>
                <p className="mt-1 text-sm font-semibold text-muted">
                  Simpan cadangan JSON agar aman saat ganti browser, atau export CSV untuk langsung
                  dibuka di Google Sheets.
                </p>

                {backupNotice && (
                  <div className="mt-3 p-3 rounded-xl bg-mint-soft border border-mint text-xs font-extrabold text-mint-dark">
                    {backupNotice}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={exportHabitsCsv}
                    className="hab-btn-mint px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Export CSV (Sheets)</span>
                  </button>

                  <button
                    type="button"
                    onClick={exportJson}
                    className="hab-btn-cream px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>Backup JSON</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="hab-btn-cream px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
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
                    className="px-4 py-2.5 rounded-full border-2 border-line text-xs font-extrabold text-muted hover:text-berry hover:border-berry inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Data Awal</span>
                  </button>
                </div>
              </div>

              <div className="hab-card-soft p-6 flex flex-col justify-between">
                <div>
                  <span className="hab-chip mb-3">📊 Template Google Sheets 2027</span>
                  <h3 className="font-display font-bold text-xl text-cocoa">
                    Ingin juga versi Google Sheets lengkap di Google Drive?
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-muted">
                    Sinkron otomatis di laptop, iPad, dan HP lewat Google Drive pribadimu—lengkap
                    dengan 12 bulan 2027 &amp; custom menu Mochi. Sekali bayar {SITE_CONFIG.pricing.currentPrice}.
                  </p>
                </div>

                <a
                  href={SITE_CONFIG.links.lynkCheckout}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hab-btn-primary mt-5 py-3 px-5 text-sm font-bold inline-flex items-center justify-center gap-2"
                >
                  <span>Ambil di Lynk.id · {SITE_CONFIG.pricing.currentPrice}</span>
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
