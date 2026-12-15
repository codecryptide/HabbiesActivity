import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Check,
  FileSpreadsheet,
  LayoutDashboard,
  Maximize2,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import {
  CatStage,
  MoodId,
  SITE_CONFIG,
  getMoodInfo,
  getStageInfo,
} from '../../config/siteConfig';
import { KikoCatRig, KikoMoodSticker } from '../cat/KikoCatRig';

interface DualWorkspaceShowcaseProps {
  onOpenWebApp: () => void;
}

type PreviewProduct = 'webapp' | 'sheets';
type PreviewTab = 'dashboard' | 'habit' | 'mood' | 'resolusi';

export const DualWorkspaceShowcase: React.FC<DualWorkspaceShowcaseProps> = ({
  onOpenWebApp,
}) => {
  // Interactive Sandbox state
  const [checkedIds, setCheckedIds] = useState<string[]>(['d1', 'd2']);
  const [selectedMood, setSelectedMood] = useState<MoodId>('senang');
  const sandboxCatRef = useRef<HTMLDivElement>(null);

  // Dual Product Preview Window state
  const [productMode, setProductMode] = useState<PreviewProduct>('webapp');
  const [previewTab, setPreviewTab] = useState<PreviewTab>('dashboard');
  const [zoomOpen, setZoomOpen] = useState(false);

  const demoStage = Math.min(6, Math.max(1, checkedIds.length + 1)) as CatStage;
  const stageInfo = getStageInfo(demoStage);
  const moodInfo = getMoodInfo(selectedMood);

  const toggleSandboxHabit = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (sandboxCatRef.current) {
      gsap.fromTo(
        sandboxCatRef.current,
        { scale: 0.88, rotate: -6 },
        { scale: 1, rotate: 0, duration: 0.5, ease: 'elastic.out(1.2, 0.45)' }
      );
    }
  };

  const renderPreviewBody = () => {
    if (previewTab === 'dashboard') {
      return (
        <div className="p-4 sm:p-5 bg-paper min-h-[340px]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase text-cobalt bg-cobalt-soft border border-ink px-2 py-0.5 rounded">
                {productMode === 'webapp' ? 'WEB APP LIVE · LOCALSTORAGE' : 'GOOGLE SHEETS · TAB DASHBOARD'}
              </span>
              <h4 className="font-display font-extrabold text-xl text-ink mt-1">
                Ringkasan Aktivitas Harian
              </h4>
            </div>
            <span className="font-mono text-xs font-bold bg-butter border-2 border-ink px-2.5 py-1 rounded-lg">
              🔥 STREAK 14 HARI
            </span>
          </div>

          <div className="grid sm:grid-cols-12 gap-3.5">
            <div className="sm:col-span-5 bg-white border-2 border-ink rounded-2xl p-4 flex flex-col items-center text-center shadow-[3px_3px_0_#16192C]">
              <KikoCatRig stage={5} size={116} />
              <div className="mt-1 font-mono text-[11px] font-bold bg-lilac-soft border border-ink px-2.5 py-0.5 rounded-md">
                LV.05 · KIKO PRO
              </div>
              <div className="w-full mt-3 h-2.5 bg-paper border border-ink rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-matcha" />
              </div>
            </div>

            <div className="sm:col-span-7 flex flex-col gap-3">
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-matcha-soft border-2 border-ink rounded-xl p-2.5 text-center">
                  <div className="font-mono font-bold text-lg text-ink">88%</div>
                  <div className="text-[10px] font-bold text-slateink">Minggu Ini</div>
                </div>
                <div className="bg-butter-soft border-2 border-ink rounded-xl p-2.5 text-center">
                  <div className="font-mono font-bold text-lg text-ink">21</div>
                  <div className="text-[10px] font-bold text-slateink">Best Streak</div>
                </div>
                <div className="bg-cobalt-soft border-2 border-ink rounded-xl p-2.5 text-center">
                  <div className="font-mono font-bold text-lg text-ink">142</div>
                  <div className="text-[10px] font-bold text-slateink">Total Ceklis</div>
                </div>
              </div>

              <div className="bg-white border-2 border-ink rounded-2xl p-3.5 flex-1 flex flex-col justify-between">
                <div className="flex justify-between font-mono text-[11px] font-bold text-ink mb-2">
                  <span>GRAFIK 7 HARI</span>
                  <span className="text-matcha-deep">+18% NAIK</span>
                </div>
                <div className="grid grid-cols-7 gap-1.5 items-end h-24">
                  {[60, 80, 100, 75, 90, 85, 100].map((v, i) => (
                    <div key={i} className="flex flex-col items-center gap-1 h-full justify-end">
                      <div
                        className={`w-full rounded-t-md border-2 border-ink ${
                          i === 6 ? 'bg-tangerine' : 'bg-matcha'
                        }`}
                        style={{ height: `${v}%` }}
                      />
                      <span className="font-mono text-[10px] font-bold text-slateink">
                        {['S', 'S', 'R', 'K', 'J', 'S', 'M'][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (previewTab === 'habit') {
      const rows = [
        { name: '💧 Minum 8 gelas', stage: 6 as const, days: [1, 1, 1, 1, 1, 1, 1] },
        { name: '🏃 Olahraga 15 mnt', stage: 4 as const, days: [1, 1, 0, 1, 1, 1, 0] },
        { name: '📖 Baca 10 halaman', stage: 5 as const, days: [1, 1, 1, 0, 1, 1, 1] },
        { name: '💻 Deep work 1 jam', stage: 3 as const, days: [1, 0, 1, 1, 1, 0, 1] },
      ];
      return (
        <div className="p-4 sm:p-5 bg-paper min-h-[340px]">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-display font-extrabold text-lg text-ink">
              {productMode === 'sheets' ? 'Grid Spreadsheet + Rumus Otomatis' : 'Matriks Habit Interaktif 7 Hari'}
            </h4>
            <span className="font-mono text-[11px] font-bold bg-matcha-soft border border-ink px-2 py-0.5 rounded">
              KIKO PER BARIS
            </span>
          </div>
          <div className="bg-white border-2 border-ink rounded-2xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[440px]">
              <thead>
                <tr className="bg-butter-soft border-b-2 border-ink font-mono text-[11px] text-ink">
                  <th className="py-2 px-3">AKTIVITAS</th>
                  <th className="py-2 px-2 text-center">KIKO</th>
                  {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((d, i) => (
                    <th key={i} className="py-2 px-1.5 text-center">
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/15 text-xs font-bold">
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td className="py-2.5 px-3 text-ink">{r.name}</td>
                    <td className="py-1.5 px-2 text-center">
                      <div className="inline-flex items-center gap-1 bg-paper border border-ink px-1.5 py-0.5 rounded-lg">
                        <KikoCatRig stage={r.stage} size={26} />
                        <span className="font-mono text-[10px]">L{r.stage}</span>
                      </div>
                    </td>
                    {r.days.map((c, idx) => (
                      <td key={idx} className="py-2 px-1 text-center">
                        <span
                          className={`inline-flex w-6 h-6 rounded-md border-2 border-ink items-center justify-center ${
                            c ? 'bg-matcha text-white' : 'bg-paper text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (previewTab === 'mood') {
      const sample: MoodId[] = [
        'luar-biasa', 'senang', 'biasa', 'senang', 'luar-biasa', 'kurang', 'senang',
        'senang', 'luar-biasa', 'biasa', 'senang', 'sedih', 'senang', 'luar-biasa',
      ];
      return (
        <div className="p-4 sm:p-5 bg-paper min-h-[340px]">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-display font-extrabold text-lg text-ink">
              Kalender Stiker Mood Bulanan
            </h4>
            <span className="font-mono text-[11px] font-bold bg-lilac-soft border border-ink px-2 py-0.5 rounded">
              DESEMBER 2026
            </span>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {sample.map((m, i) => (
              <div
                key={i}
                className="bg-white border-2 border-ink rounded-xl p-1.5 flex flex-col items-center"
              >
                <span className="font-mono text-[10px] font-bold text-slateink mb-1">{i + 1}</span>
                <KikoMoodSticker mood={m} size={34} />
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="p-4 sm:p-5 bg-paper min-h-[340px]">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-display font-extrabold text-lg text-ink">
            Papan Resolusi &amp; Milestone 2027
          </h4>
          <span className="font-mono text-[11px] font-bold bg-butter border border-ink px-2 py-0.5 rounded">
            12 BULAN
          </span>
        </div>
        <div className="space-y-2.5">
          {[
            { title: 'Olahraga rutin 3x seminggu', why: 'Energi stabil & tidur berkualitas', pct: 83, stage: 5 as const },
            { title: 'Tamatkan 12 buku pilihan', why: 'Upgrade skill karier & bisnis', pct: 58, stage: 4 as const },
            { title: 'Sisihkan dana darurat rutin', why: 'Ketenangan finansial 2027', pct: 100, stage: 6 as const },
          ].map((g) => (
            <div
              key={g.title}
              className="bg-white border-2 border-ink rounded-2xl p-3 flex items-center justify-between gap-3 shadow-[3px_3px_0_#16192C]"
            >
              <div className="flex-1">
                <div className="font-display font-bold text-sm text-ink">{g.title}</div>
                <div className="text-[11px] font-semibold text-slateink">{g.why}</div>
                <div className="mt-2 h-2.5 bg-paper border border-ink rounded-full overflow-hidden">
                  <div className="h-full bg-cobalt" style={{ width: `${g.pct}%` }} />
                </div>
              </div>
              <div className="text-center shrink-0">
                <KikoCatRig stage={g.stage} size={48} />
                <div className="font-mono text-[11px] font-bold text-ink">{g.pct}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section id="sandbox" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold bg-matcha-soft border-2 border-ink px-3 py-1 rounded-lg shadow-[3px_3px_0_#16192C] mb-3">
          🧪 SANDBOX &amp; DUAL PREVIEW
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
          Mainkan demonya, intip kedua produknya
        </h2>
        <p className="mt-3 text-slateink font-semibold text-base sm:text-lg">
          Coba centang aktivitas &amp; pilih stiker mood di sebelah kiri, lalu bandingkan tampilan{' '}
          <strong className="text-ink">Web App</strong> dan{' '}
          <strong className="text-ink">Google Sheets</strong> di jendela sebelah kanan.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-7 items-stretch">
        {/* Left: Sticky-Note Interactive Sandbox (5 cols) */}
        <div className="lg:col-span-5 sticker-card p-5 sm:p-6 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-center justify-between gap-2 pb-4 border-b-2 border-dashed border-ink/25">
              <div>
                <span className="font-mono text-[11px] font-bold text-tangerine uppercase">
                  MINI PLAYGROUND
                </span>
                <h3 className="font-display font-extrabold text-xl text-ink">
                  Ceklis &amp; Mood Hari Ini
                </h3>
              </div>
              <div
                ref={sandboxCatRef}
                className="w-20 h-20 rounded-2xl border-2 border-ink flex items-center justify-center shrink-0 shadow-[3px_3px_0_#16192C]"
                style={{ backgroundColor: stageInfo.cardBg }}
              >
                <KikoCatRig stage={demoStage} size={76} />
              </div>
            </div>

            {/* Sandbox 5 Habit Toggles */}
            <div className="mt-4 space-y-2">
              {SITE_CONFIG.demoHabits.map((h) => {
                const done = checkedIds.includes(h.id);
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => toggleSandboxHabit(h.id)}
                    className={`w-full text-left flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border-2 border-ink text-sm font-bold transition-all ${
                      done
                        ? 'bg-matcha-soft shadow-[2px_2px_0_#16192C]'
                        : 'bg-paper hover:bg-butter-soft'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-5 h-5 rounded-md border-2 border-ink flex items-center justify-center shrink-0 ${
                          done ? 'bg-matcha text-white' : 'bg-white text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                      </span>
                      <span>{h.icon}</span>
                      <span className={done ? 'line-through text-slateink' : 'text-ink'}>
                        {h.name}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-cobalt">+{h.xp}</span>
                  </button>
                );
              })}
            </div>

            {/* Sandbox Mood Sticker Strip */}
            <div
              className="mt-5 p-3.5 rounded-2xl border-2 border-ink transition-colors"
              style={{ backgroundColor: moodInfo.softBg }}
            >
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-mono text-[11px] font-bold text-ink">
                  MOOD: {moodInfo.label.toUpperCase()}
                </span>
                <span className="text-[11px] font-bold text-slateink truncate ml-2">
                  {moodInfo.tagline}
                </span>
              </div>
              <div role="radiogroup" aria-label="Pilih mood sandbox" className="grid grid-cols-5 gap-1.5">
                {SITE_CONFIG.moods.map((m) => {
                  const active = m.id === selectedMood;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedMood(m.id)}
                      className={`flex flex-col items-center p-1.5 rounded-xl border-2 transition-all ${
                        active
                          ? 'bg-white border-ink -translate-y-1 shadow-[3px_3px_0_#16192C]'
                          : 'bg-white/70 border-transparent hover:border-ink/40'
                      }`}
                    >
                      <KikoMoodSticker mood={m.id} size={32} />
                      <span className="mt-1 text-[10px] font-extrabold text-ink">{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenWebApp}
            className="pop-btn pop-btn-cobalt w-full mt-5 py-3 px-4 text-sm inline-flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Buka Web App Habit Tracker Penuh</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Dual-Product Desktop Window Switcher (7 cols) */}
        <div className="lg:col-span-7 sticker-card overflow-hidden flex flex-col justify-between bg-white">
          {/* Desktop Window Header with Web App vs Sheets Mode Switch */}
          <div className="bg-ink text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setProductMode('webapp')}
                className={`px-3 py-1 rounded-lg font-mono text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
                  productMode === 'webapp'
                    ? 'bg-matcha text-ink'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Mode Web App</span>
              </button>
              <button
                type="button"
                onClick={() => setProductMode('sheets')}
                className={`px-3 py-1 rounded-lg font-mono text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
                  productMode === 'sheets'
                    ? 'bg-butter text-ink'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Mode Google Sheets</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 font-mono text-[11px] font-bold inline-flex items-center gap-1"
            >
              <Maximize2 className="w-3 h-3" />
              <span>Zoom</span>
            </button>
          </div>

          {/* Preview Body */}
          <div className="flex-1">{renderPreviewBody()}</div>

          {/* Bottom Tab Switcher */}
          <div className="bg-white border-t-[2.5px] border-ink px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              {(
                [
                  { id: 'dashboard', label: 'Dashboard' },
                  { id: 'habit', label: 'Habit Matrix' },
                  { id: 'mood', label: 'Mood' },
                  { id: 'resolusi', label: 'Resolusi 2027' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPreviewTab(t.id)}
                  className={`px-3 py-1.5 rounded-xl font-display font-bold text-xs sm:text-sm border-2 transition-all ${
                    previewTab === t.id
                      ? 'bg-butter text-ink border-ink shadow-[2px_2px_0_#16192C]'
                      : 'bg-paper text-slateink border-transparent hover:border-ink/40'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] font-bold text-slateink hidden sm:inline">
              {productMode === 'webapp' ? 'habbies.app/#app' : 'sheets.google.com/habbies'}
            </span>
          </div>
        </div>
      </div>

      {/* Zoom Modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Perbesar preview Habbies"
          className="fixed inset-0 z-[70] bg-ink/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="sticker-card max-w-4xl w-full overflow-hidden bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-ink text-white px-5 py-3 flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-butter">
                PREVIEW {productMode.toUpperCase()} · TAB {previewTab.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Tutup modal zoom"
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-tangerine flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[76vh] overflow-y-auto">{renderPreviewBody()}</div>
          </div>
        </div>
      )}
    </section>
  );
};
