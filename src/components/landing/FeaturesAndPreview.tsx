import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Maximize2,
  X,
  Wifi,
  BatteryCharging,
  LayoutDashboard,
  Check,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG, getDaysUntil2027WIB } from '../../config/siteConfig';
import { MochiCatRig, MochiMoodFace } from '../cat/MochiCatRig';

gsap.registerPlugin(ScrollTrigger);

type PreviewTabId = 'dashboard' | 'habit' | 'mood' | 'resolusi';

interface FeaturesAndPreviewProps {
  onOpenWebApp: () => void;
}

export const FeaturesAndPreview: React.FC<FeaturesAndPreviewProps> = ({
  onOpenWebApp,
}) => {
  const [activeTab, setActiveTab] = useState<PreviewTabId>('dashboard');
  const [zoomOpen, setZoomOpen] = useState(false);
  const deviceRef = useRef<HTMLDivElement>(null);
  const daysLeft = getDaysUntil2027WIB();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !deviceRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        deviceRef.current,
        { rotateX: 14, y: 36, opacity: 0.85 },
        {
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: deviceRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const renderMiniFeatureArt = (id: string) => {
    switch (id) {
      case 'mochi-habit':
        return (
          <div className="h-28 rounded-2xl bg-soft border-2 border-peach/80 flex items-center justify-around px-3">
            <MochiCatRig stage={1} size={62} />
            <span className="font-display font-bold text-berry">→</span>
            <MochiCatRig stage={4} size={68} />
            <span className="font-display font-bold text-berry">→</span>
            <MochiCatRig stage={6} size={74} />
          </div>
        );
      case 'webapp-live':
        return (
          <div className="h-28 rounded-2xl bg-mint-soft border-2 border-mint/60 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold text-mint-dark bg-white px-2.5 py-0.5 rounded-full border border-mint/50">
                ⚡ Live Web App
              </span>
              <span className="text-[11px] font-extrabold text-cocoa">Auto-save</span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 bg-white rounded-xl px-2.5 py-1.5 border border-line">
                <span className="w-4 h-4 rounded bg-mint text-white flex items-center justify-center">
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
                <span className="text-xs font-bold text-cocoa">Olahraga pagi 15 mnt</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 rounded-xl px-2.5 py-1 border border-line">
                <span className="w-4 h-4 rounded border-2 border-peach bg-cream" />
                <span className="text-xs font-bold text-muted">Baca 10 halaman</span>
              </div>
            </div>
          </div>
        );
      case 'mood-calendar':
        return (
          <div className="h-28 rounded-2xl bg-gold-soft/75 border-2 border-gold/50 p-3 flex items-center justify-around">
            <MochiMoodFace mood="luar-biasa" size={44} />
            <MochiMoodFace mood="senang" size={44} />
            <MochiMoodFace mood="biasa" size={44} />
            <MochiMoodFace mood="kurang" size={44} />
            <MochiMoodFace mood="sedih" size={44} />
          </div>
        );
      case 'resolusi-2027':
        return (
          <div className="h-28 rounded-2xl bg-blush/45 border-2 border-blush p-3 flex flex-col justify-center gap-2">
            <div className="bg-white rounded-xl p-2 border border-line">
              <div className="flex justify-between text-[11px] font-extrabold text-cocoa mb-1">
                <span>🎯 Nabung Dana Darurat</span>
                <span className="text-berry">75%</span>
              </div>
              <div className="h-2.5 rounded-full bg-cream overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-berry" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-2 border border-line">
              <div className="flex justify-between text-[11px] font-extrabold text-cocoa mb-1">
                <span>📚 Baca 12 Buku 2027</span>
                <span className="text-mint-dark">58%</span>
              </div>
              <div className="h-2.5 rounded-full bg-cream overflow-hidden">
                <div className="h-full w-7/12 rounded-full bg-mint" />
              </div>
            </div>
          </div>
        );
      case 'google-sheets':
        return (
          <div className="h-28 rounded-2xl bg-cream border-2 border-line p-3 flex flex-col justify-between">
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-t-lg bg-mint text-white text-[10px] font-extrabold">
                Dashboard
              </span>
              <span className="px-2 py-0.5 rounded-t-lg bg-soft text-cocoa text-[10px] font-bold">
                Habit
              </span>
              <span className="px-2 py-0.5 rounded-t-lg bg-soft text-cocoa text-[10px] font-bold">
                Mood
              </span>
              <span className="px-2 py-0.5 rounded-t-lg bg-soft text-cocoa text-[10px] font-bold">
                Resolusi
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5 bg-white p-2 rounded-xl border border-line text-[10px] font-bold text-center">
              <div className="bg-mint-soft rounded py-1 text-mint-dark">✓</div>
              <div className="bg-mint-soft rounded py-1 text-mint-dark">✓</div>
              <div className="bg-gold-soft rounded py-1 text-gold-dark">★</div>
              <div className="bg-soft rounded py-1 text-berry">Lv.5</div>
            </div>
          </div>
        );
      default:
        return (
          <div className="h-28 rounded-2xl bg-sky-soft border-2 border-sky/60 p-3 flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-extrabold text-sky-dark uppercase">Hitung Mundur</div>
              <div className="font-display font-bold text-2xl text-cocoa leading-tight">
                {daysLeft > 0 ? `${daysLeft} hari` : 'Tahun 2027!'}
              </div>
              <div className="text-[11px] font-bold text-muted">Menuju 2027 · WIB</div>
            </div>
            <div className="bg-white rounded-2xl px-3 py-2 border-2 border-line text-center shadow-[0_3px_0_#C8DCF8]">
              <div className="text-xs font-extrabold text-berry">🔥 12</div>
              <div className="text-[10px] font-bold text-muted">Streak</div>
            </div>
          </div>
        );
    }
  };

  const renderDeviceScreen = (tab: PreviewTabId) => {
    if (tab === 'dashboard') {
      return (
        <div className="p-4 sm:p-6 bg-[#FFF9F2] min-h-[340px] sm:min-h-[390px]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-berry">
                Habbies Dashboard · Google Sheets &amp; Web App
              </span>
              <h4 className="font-display font-bold text-xl sm:text-2xl text-cocoa">
                Hai, Sahabat Habbies! 👋
              </h4>
            </div>
            <span className="bg-gold-soft border border-gold/60 text-cocoa text-xs font-extrabold px-3 py-1 rounded-full">
              ⏳ {daysLeft > 0 ? `Sisa ${daysLeft} hari ke 2027` : 'Edisi 2027 Aktif'}
            </span>
          </div>

          <div className="grid sm:grid-cols-12 gap-3.5">
            {/* Main Mochi status */}
            <div className="sm:col-span-5 bg-white border-2 border-line rounded-2xl p-4 flex flex-col items-center text-center shadow-[0_4px_0_#FFD1B8]">
              <MochiCatRig stage={5} size={115} />
              <span className="mt-1 text-xs font-extrabold text-berry bg-soft px-2.5 py-0.5 rounded-full">
                Level 5 · Glow Up Mochi
              </span>
              <div className="w-full mt-3">
                <div className="flex justify-between text-[11px] font-extrabold text-muted mb-1">
                  <span>Menuju Royal Mochi</span>
                  <span>82%</span>
                </div>
                <div className="h-2.5 rounded-full bg-cream overflow-hidden">
                  <div className="h-full w-[82%] bg-gradient-to-r from-mint to-gold rounded-full" />
                </div>
              </div>
            </div>

            {/* KPIs + Bar chart */}
            <div className="sm:col-span-7 flex flex-col gap-3">
              <div className="grid grid-cols-3 gap-2.5">
                <div className="bg-white border-2 border-line rounded-2xl p-3 text-center">
                  <div className="font-display font-bold text-xl text-berry">14</div>
                  <div className="text-[11px] font-bold text-muted">Streak Aktif</div>
                </div>
                <div className="bg-white border-2 border-line rounded-2xl p-3 text-center">
                  <div className="font-display font-bold text-xl text-mint-dark">21</div>
                  <div className="text-[11px] font-bold text-muted">Best Streak</div>
                </div>
                <div className="bg-white border-2 border-line rounded-2xl p-3 text-center">
                  <div className="font-display font-bold text-xl text-gold-dark">86%</div>
                  <div className="text-[11px] font-bold text-muted">Konsistensi</div>
                </div>
              </div>

              <div className="bg-white border-2 border-line rounded-2xl p-3.5 flex-1 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-extrabold text-cocoa mb-2">
                  <span>Progres Mingguan</span>
                  <span className="text-mint-dark">+14% minggu ini</span>
                </div>
                <div className="grid grid-cols-7 gap-1.5 items-end h-24 pt-2">
                  {[65, 85, 100, 80, 90, 75, 100].map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-1 h-full justify-end">
                      <div
                        className="w-full rounded-t-lg bg-gradient-to-t from-berry/80 to-peach transition-all"
                        style={{ height: `${val}%` }}
                      />
                      <span className="text-[10px] font-bold text-muted">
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

    if (tab === 'habit') {
      const sampleRows = [
        { name: '💧 Minum 8 gelas', lvl: 6 as const, checks: [1, 1, 1, 1, 1, 1, 1] },
        { name: '🏃 Olahraga 15 mnt', lvl: 4 as const, checks: [1, 1, 0, 1, 1, 1, 0] },
        { name: '📖 Baca 10 halaman', lvl: 5 as const, checks: [1, 1, 1, 1, 0, 1, 1] },
        { name: '💻 Deep work 1 jam', lvl: 3 as const, checks: [1, 0, 1, 1, 1, 0, 1] },
      ];
      return (
        <div className="p-4 sm:p-6 bg-[#FFF9F2] min-h-[340px] sm:min-h-[390px]">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-display font-bold text-lg sm:text-xl text-cocoa">
              Grid Habit Bulanan + Mochi per Baris
            </h4>
            <span className="text-xs font-extrabold text-mint-dark bg-mint-soft px-2.5 py-1 rounded-full">
              Menu Mochi Aktif
            </span>
          </div>
          <div className="bg-white border-2 border-line rounded-2xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[460px]">
              <thead>
                <tr className="bg-soft text-[11px] font-extrabold text-cocoa border-b-2 border-line">
                  <th className="py-2.5 px-3">Aktivitas</th>
                  <th className="py-2.5 px-2 text-center">Mochi</th>
                  {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d) => (
                    <th key={d} className="py-2.5 px-1.5 text-center">
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-xs font-bold">
                {sampleRows.map((row) => (
                  <tr key={row.name} className="hover:bg-cream/60">
                    <td className="py-2.5 px-3 text-cocoa">{row.name}</td>
                    <td className="py-1.5 px-2 text-center">
                      <div className="inline-flex items-center gap-1 bg-soft px-2 py-0.5 rounded-full">
                        <MochiCatRig stage={row.lvl} size={28} />
                        <span className="text-[10px] font-extrabold text-berry">Lv.{row.lvl}</span>
                      </div>
                    </td>
                    {row.checks.map((c, idx) => (
                      <td key={idx} className="py-2 px-1.5 text-center">
                        <span
                          className={`inline-flex w-6 h-6 rounded-lg items-center justify-center border-2 ${
                            c
                              ? 'bg-mint border-mint-dark text-white'
                              : 'bg-cream border-line text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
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

    if (tab === 'mood') {
      const sampleDays: Array<'luar-biasa' | 'senang' | 'biasa' | 'kurang' | 'sedih'> = [
        'senang', 'luar-biasa', 'senang', 'biasa', 'senang', 'luar-biasa', 'senang',
        'kurang', 'biasa', 'senang', 'luar-biasa', 'senang', 'sedih', 'senang',
      ];
      return (
        <div className="p-4 sm:p-6 bg-[#FFF9F2] min-h-[340px] sm:min-h-[390px]">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-display font-bold text-lg sm:text-xl text-cocoa">
              Kalender Mood Harian · Ekspresi Mochi
            </h4>
            <span className="text-xs font-extrabold text-berry bg-blush/50 px-2.5 py-1 rounded-full">
              Desember 2026
            </span>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {sampleDays.map((m, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-line rounded-2xl p-1.5 sm:p-2 flex flex-col items-center justify-center"
              >
                <span className="text-[10px] font-extrabold text-muted mb-1">{idx + 1}</span>
                <MochiMoodFace mood={m} size={34} />
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="p-4 sm:p-6 bg-[#FFF9F2] min-h-[340px] sm:min-h-[390px]">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-display font-bold text-lg sm:text-xl text-cocoa">
            Resolusi 2027 &amp; Milestone Bulanan
          </h4>
          <span className="text-xs font-extrabold text-gold-dark bg-gold-soft px-2.5 py-1 rounded-full">
            Target Tahunan
          </span>
        </div>
        <div className="space-y-3">
          {[
            {
              title: 'Lari rutin 3x seminggu',
              why: 'Biar tubuh fit, fokus kerja tajam, dan tidur nyenyak.',
              pct: 83,
              lvl: 5 as const,
            },
            {
              title: 'Selesaikan 12 buku non-fiksi',
              why: 'Upgrade skill karier & wawasan bisnis digital.',
              pct: 58,
              lvl: 4 as const,
            },
            {
              title: 'Bangun kebiasaan journaling',
              why: 'Menjaga kesehatan mental & refleksi harian.',
              pct: 100,
              lvl: 6 as const,
            },
          ].map((goal) => (
            <div
              key={goal.title}
              className="bg-white border-2 border-line rounded-2xl p-3.5 flex items-center justify-between gap-3"
            >
              <div className="flex-1">
                <div className="font-display font-bold text-sm sm:text-base text-cocoa">
                  {goal.title}
                </div>
                <div className="text-xs font-semibold text-muted mt-0.5">
                  Kenapa penting: {goal.why}
                </div>
                <div className="mt-2 h-2.5 rounded-full bg-cream overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-mint to-berry"
                    style={{ width: `${goal.pct}%` }}
                  />
                </div>
              </div>
              <div className="text-center shrink-0">
                <MochiCatRig stage={goal.lvl} size={52} />
                <div className="text-[11px] font-extrabold text-berry">{goal.pct}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Features Grid */}
      <section id="fitur" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="hab-chip mb-3">🎁 Isi paket Habbies</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-cocoa leading-tight">
            Dua cara seru membangun kebiasaan harian
          </h2>
          <p className="mt-3 text-muted font-semibold text-base sm:text-lg">
            Pakai <strong className="text-cocoa">Web App Habbies</strong> langsung di browser untuk
            tracking kilat, atau salin <strong className="text-cocoa">Google Sheets 2027</strong> ke
            Drive pribadimu untuk analisis lengkap setahun penuh.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE_CONFIG.features.map((feat) => (
            <div key={feat.id} className="hab-card p-5 flex flex-col justify-between hover:-translate-y-1 transition-transform">
              <div>
                {renderMiniFeatureArt(feat.id)}
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold text-berry bg-soft border border-peach rounded-full px-2.5 py-0.5">
                    {feat.tag}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display font-bold text-xl text-cocoa">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-muted leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 3D iPad Device Preview */}
      <section id="preview" className="py-16 sm:py-24 px-4 sm:px-6 bg-soft/65 border-y-2 border-peach/60">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="hab-chip mb-3">📱 Intip tampilannya</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-cocoa leading-tight">
              Rapi, menggemaskan, dan enak dipakai
            </h2>
            <p className="mt-3 text-muted font-semibold text-base sm:text-lg">
              Nyaman di laptop, iPad, maupun HP. Klik tab di bawah untuk mengintip setiap bagian,
              atau langsung buka versi Web App live-nya.
            </p>
          </div>

          {/* 3D iPad Frame */}
          <div className="[perspective:1200px]">
            <div
              ref={deviceRef}
              className="bg-[#332420] rounded-[34px] p-3 sm:p-4 border-4 border-[#533D37] shadow-[0_18px_0_#E9C7B6,0_30px_60px_rgba(74,53,47,0.18)]"
            >
              {/* iPad Screen */}
              <div className="bg-white rounded-[24px] overflow-hidden border-2 border-[#4A352F]/20">
                {/* Fake Tablet Status Bar */}
                <div className="bg-cream border-b-2 border-line px-4 py-2 flex items-center justify-between text-[11px] font-extrabold text-cocoa">
                  <div className="flex items-center gap-2">
                    <span>9:41</span>
                    <span className="hidden sm:inline text-muted">· Habbies Build Activity</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setZoomOpen(true)}
                      className="inline-flex items-center gap-1 bg-white border border-line hover:border-berry text-cocoa px-2.5 py-0.5 rounded-full transition-colors"
                    >
                      <Maximize2 className="w-3 h-3" />
                      <span>Perbesar</span>
                    </button>
                    <Wifi className="w-3.5 h-3.5 text-cocoa" />
                    <span className="inline-flex items-center gap-0.5">
                      92% <BatteryCharging className="w-3.5 h-3.5 text-mint-dark" />
                    </span>
                  </div>
                </div>

                {/* Inner Screen Content */}
                {renderDeviceScreen(activeTab)}

                {/* Bottom Google Sheets-like Tab Bar */}
                <div className="bg-soft border-t-2 border-line px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {(
                      [
                        { id: 'dashboard', label: 'Dashboard' },
                        { id: 'habit', label: 'Habit' },
                        { id: 'mood', label: 'Mood' },
                        { id: 'resolusi', label: 'Resolusi 2027' },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveTab(t.id)}
                        className={`px-3.5 py-1.5 rounded-xl font-display font-bold text-xs sm:text-sm transition-all border-2 ${
                          activeTab === t.id
                            ? 'bg-white text-berry border-berry shadow-[0_3px_0_#FFD1B8]'
                            : 'bg-cream/80 text-muted border-transparent hover:bg-white hover:text-cocoa'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={onOpenWebApp}
                    className="hab-btn-mint px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>Buka Live Web App</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zoom Modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Perbesar tampilan Habbies"
          className="fixed inset-0 z-[70] bg-cocoa/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="bg-white rounded-[28px] border-2 border-line max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-soft border-b-2 border-line px-5 py-3 flex items-center justify-between">
              <div className="inline-flex items-center gap-2 font-display font-bold text-cocoa">
                <Sparkles className="w-4 h-4 text-gold" />
                <span>Preview Habbies — Tab {activeTab.toUpperCase()}</span>
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Tutup preview"
                className="w-8 h-8 rounded-full bg-white border-2 border-line flex items-center justify-center hover:border-berry"
              >
                <X className="w-4 h-4 text-cocoa" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-y-auto">{renderDeviceScreen(activeTab)}</div>
          </div>
        </div>
      )}
    </>
  );
};
