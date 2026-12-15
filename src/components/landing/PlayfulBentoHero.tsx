import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileSpreadsheet,
  LayoutDashboard,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CatStage, SITE_CONFIG, getStageInfo } from '../../config/siteConfig';
import { KikoCatRig } from '../cat/KikoCatRig';

interface PlayfulBentoHeroProps {
  onOpenWebApp: () => void;
}

const HERO_TASKS = [
  { id: 'ht1', label: 'Minum air pagi 1 gelas', xp: 25 },
  { id: 'ht2', label: 'Stretching / gerak 5 menit', xp: 30 },
  { id: 'ht3', label: 'Fokus kerja / belajar 25 mnt', xp: 45 },
];

const POP_SHOUTS = ['YOSH! +XP', 'MEOW GASPOL!', 'STREAK ON!', 'NICE WORK!'];

export const PlayfulBentoHero: React.FC<PlayfulBentoHeroProps> = ({ onOpenWebApp }) => {
  const containerRef = useRef<HTMLElement>(null);
  const kikoRef = useRef<HTMLButtonElement>(null);

  const [doneIds, setDoneIds] = useState<string[]>(['ht1']);
  const [shoutIdx, setShoutIdx] = useState(0);
  const [showShout, setShowShout] = useState(false);

  const totalXp = HERO_TASKS.reduce((sum, t) => (doneIds.includes(t.id) ? sum + t.xp : sum), 0);
  const heroStage = (doneIds.length === 0 ? 1 : doneIds.length === 1 ? 3 : doneIds.length === 2 ? 4 : 6) as CatStage;
  const stageInfo = getStageInfo(heroStage);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-pop', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'back.out(1.4)',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const bounceKiko = () => {
    setShoutIdx((i) => (i + 1) % POP_SHOUTS.length);
    setShowShout(true);
    if (kikoRef.current) {
      gsap.fromTo(
        kikoRef.current,
        { scaleX: 1.15, scaleY: 0.86 },
        { scaleX: 1, scaleY: 1, duration: 0.55, ease: 'elastic.out(1.2, 0.45)' }
      );
    }
  };

  const toggleHeroTask = (id: string) => {
    setDoneIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    bounceKiko();
  };

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative bg-notebook-grid pt-10 pb-16 sm:pt-14 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Column (7 cols) */}
          <div className="lg:col-span-7">
            {/* Playful Rotated Sticker Badges */}
            <div className="hero-pop flex flex-wrap items-center gap-2.5 mb-6">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold bg-matcha-soft border-2 border-ink px-3 py-1 rounded-lg -rotate-1 shadow-[3px_3px_0_#16192C]">
                <Zap className="w-3.5 h-3.5 text-matcha-deep" />
                WEB APP GRATIS
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold bg-butter border-2 border-ink px-3 py-1 rounded-lg rotate-1 shadow-[3px_3px_0_#16192C]">
                <FileSpreadsheet className="w-3.5 h-3.5 text-ink" />
                GOOGLE SHEETS 2027
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold bg-white border-2 border-ink px-3 py-1 rounded-lg shadow-[3px_3px_0_#16192C]">
                🐾 MASKOT KIKO
              </span>
            </div>

            <h1 className="hero-pop font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.85rem] leading-[1.04] text-ink">
              Bangun Aktivitas Harian{' '}
              <span className="relative inline-block px-2.5 py-0.5 bg-butter border-[2.5px] border-ink rounded-2xl -rotate-1 shadow-[4px_4px_0_#16192C] mt-1">
                Tanpa Terasa Berat.
              </span>
            </h1>

            <p className="hero-pop mt-6 text-base sm:text-lg text-slateink font-semibold max-w-xl leading-relaxed">
              Setiap ceklis harian memberimu XP dan mengubah{' '}
              <strong className="text-ink">Kiko si kucing calico</strong> dari mode rebahan hingga
              jadi Legend. Langsung pakai{' '}
              <strong className="text-ink">Web App Habit Tracker</strong> di browser atau koleksi{' '}
              <strong className="text-ink">Template Google Sheets 2027</strong> sekali bayar.
            </p>

            {/* Primary Dual CTAs */}
            <div className="hero-pop mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenWebApp}
                className="pop-btn pop-btn-matcha px-6 py-4 text-base inline-flex items-center justify-center gap-2"
              >
                <LayoutDashboard className="w-5 h-5" />
                <span>Buka Web App Gratis</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={SITE_CONFIG.links.lynkCheckout}
                target="_blank"
                rel="noopener noreferrer"
                className="pop-btn pop-btn-tangerine px-6 py-4 text-base inline-flex items-center justify-center gap-2"
              >
                <span>Ambil Google Sheets · {SITE_CONFIG.pricing.currentPrice}</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>

            {/* Compact Trust / Launch Slot Bar */}
            <div className="hero-pop mt-7 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-slateink">
              <div className="inline-flex items-center gap-2 bg-white border-2 border-ink rounded-xl px-3.5 py-2 shadow-[3px_3px_0_#16192C]">
                <span className="w-2.5 h-2.5 rounded-full bg-matcha animate-pulse" />
                <span className="font-mono text-xs text-ink">
                  LAUNCHING SLOT: <strong>{SITE_CONFIG.pricing.remainingSlots}/{SITE_CONFIG.pricing.totalLaunchSlots}</strong>
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-cobalt-soft border-2 border-ink rounded-xl px-3.5 py-2 font-mono text-xs text-ink">
                ✓ SEKALI BAYAR · TANPA LANGGANAN
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Mini Playable "Kiko Desk Widget" (5 cols) */}
          <div className="lg:col-span-5 hero-pop">
            <div className="sticker-card overflow-hidden bg-white">
              {/* Retro Indie Window Titlebar */}
              <div className="bg-ink text-white px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-tangerine border border-white/30" />
                  <span className="w-3 h-3 rounded-full bg-butter border border-white/30" />
                  <span className="w-3 h-3 rounded-full bg-matcha border border-white/30" />
                  <span className="ml-2 font-mono text-[11px] font-bold tracking-wide text-butter">
                    KIKO_DESK.APP · LIVE
                  </span>
                </div>
                <span className="font-mono text-[11px] font-bold bg-matcha text-ink px-2 py-0.5 rounded-md">
                  {totalXp} XP
                </span>
              </div>

              {/* Interactive Character Stage */}
              <div
                className="relative p-5 flex flex-col items-center border-b-[2.5px] border-ink transition-colors duration-300"
                style={{ backgroundColor: stageInfo.cardBg }}
              >
                <div className="w-full flex items-center justify-between mb-1">
                  <span className="font-mono text-xs font-bold bg-white border-2 border-ink px-2.5 py-0.5 rounded-lg shadow-[2px_2px_0_#16192C]">
                    {stageInfo.badge} · {stageInfo.name}
                  </span>
                  <span className="font-mono text-xs font-bold text-ink bg-butter border-2 border-ink px-2.5 py-0.5 rounded-lg">
                    {stageInfo.popWord}
                  </span>
                </div>

                {showShout && (
                  <div className="absolute top-14 right-5 z-20 font-display font-extrabold text-xs bg-tangerine text-white border-2 border-ink px-3 py-1 rounded-xl rotate-3 shadow-[3px_3px_0_#16192C]">
                    {POP_SHOUTS[shoutIdx]}
                  </div>
                )}

                <button
                  ref={kikoRef}
                  type="button"
                  onClick={bounceKiko}
                  aria-label="Ketuk Kiko untuk menyapa"
                  className="cursor-pointer focus:outline-none my-1"
                >
                  <KikoCatRig stage={heroStage} size={205} />
                </button>

                {/* Live XP Bar */}
                <div className="w-full mt-1">
                  <div className="flex justify-between font-mono text-[11px] font-bold text-ink mb-1">
                    <span>COBA CENTANG DI BAWAH ↓</span>
                    <span>{Math.round((doneIds.length / HERO_TASKS.length) * 100)}%</span>
                  </div>
                  <div className="h-3.5 bg-white border-2 border-ink rounded-full overflow-hidden p-0.5">
                    <div
                      className="h-full rounded-full bg-matcha transition-all duration-300"
                      style={{ width: `${Math.max(10, (doneIds.length / HERO_TASKS.length) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* 3 Playable Mini Tasks right inside the Hero */}
              <div className="p-4 bg-paper space-y-2">
                {HERO_TASKS.map((t) => {
                  const checked = doneIds.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleHeroTask(t.id)}
                      className={`w-full text-left flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border-2 border-ink font-bold text-xs sm:text-sm transition-all ${
                        checked
                          ? 'bg-matcha-soft shadow-[2px_2px_0_#16192C]'
                          : 'bg-white hover:bg-butter-soft shadow-[3px_3px_0_#16192C]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-5 h-5 rounded-md border-2 border-ink flex items-center justify-center shrink-0 ${
                            checked ? 'bg-matcha text-white' : 'bg-white text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                        </span>
                        <span className={checked ? 'line-through text-slateink' : 'text-ink'}>
                          {t.label}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-cobalt shrink-0">
                        +{t.xp} XP
                      </span>
                    </button>
                  );
                })}

                <div className="pt-1 flex items-center justify-between text-[11px] font-bold text-slateink">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-tangerine" /> Ketuk Kiko atau centang tugas!
                  </span>
                  <button
                    type="button"
                    onClick={onOpenWebApp}
                    className="font-mono text-cobalt hover:underline font-bold"
                  >
                    Buka Full App →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
