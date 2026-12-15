import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Sparkles, LayoutDashboard, Sheet } from 'lucide-react';
import { SITE_CONFIG, getDaysUntil2027WIB } from '../../config/siteConfig';
import { MochiCatRig, MochiMoodFace } from '../cat/MochiCatRig';

interface HeroSectionProps {
  onOpenWebApp: () => void;
  heroRef: React.RefObject<HTMLElement>;
}

const MEOW_MESSAGES = [
  'Meow~! Ayo centang 1 aktivitas hari ini!',
  'Purr... Kamu hebat banget sudah mampir!',
  'Mochi siap tumbuh bareng kamu di 2027!',
  'Nyan~! Coba Web App-nya gratis yuk!',
  'Pelan-pelan aja, yang penting konsisten!',
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenWebApp, heroRef }) => {
  const catBtnRef = useRef<HTMLButtonElement>(null);
  const squiggleRef = useRef<SVGPathElement>(null);
  const [meowIdx, setMeowIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const daysLeft = getDaysUntil2027WIB();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
      });

      if (squiggleRef.current) {
        const len = squiggleRef.current.getTotalLength();
        gsap.set(squiggleRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(squiggleRef.current, {
          strokeDashoffset: 0,
          duration: 1.1,
          delay: 0.4,
          ease: 'power2.out',
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [heroRef]);

  const handleTapMochi = () => {
    setMeowIdx((prev) => (prev + 1) % MEOW_MESSAGES.length);
    setShowBubble(true);
    setBurstKey((k) => k + 1);

    if (catBtnRef.current) {
      gsap.fromTo(
        catBtnRef.current,
        { scaleX: 1.14, scaleY: 0.88 },
        { scaleX: 1, scaleY: 1, duration: 0.65, ease: 'elastic.out(1.2, 0.4)' }
      );
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative bg-dot-grid pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Decorative soft clouds */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-4 sm:left-12 w-28 sm:w-40 opacity-80 cat-orbit-1"
        viewBox="0 0 140 60"
        fill="none"
      >
        <path
          d="M25 50H116C126 50 134 42 134 32C134 23 127 16 118 15C114 6 104 0 93 0C81 0 71 7 68 17C64 14 59 13 54 13C42 13 33 21 31 32C21 32 14 39 14 45C14 48 18 50 25 50Z"
          fill="#FFFFFF"
        />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-36 right-6 sm:right-14 w-24 sm:w-36 opacity-75 cat-orbit-2"
        viewBox="0 0 140 60"
        fill="none"
      >
        <path
          d="M25 50H116C126 50 134 42 134 32C134 23 127 16 118 15C114 6 104 0 93 0C81 0 71 7 68 17C64 14 59 13 54 13C42 13 33 21 31 32C21 32 14 39 14 45C14 48 18 50 25 50Z"
          fill="#FFEDE4"
        />
      </svg>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="hero-stagger inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5">
              <span className="hab-chip">
                <Sparkles className="w-4 h-4 text-gold" />
                Web App + Google Sheets · Rilis {SITE_CONFIG.brand.year}
              </span>
              {daysLeft > 0 && (
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cocoa bg-gold-soft border-2 border-gold/50 rounded-full px-3 py-1">
                  ⏳ {daysLeft} hari menuju 2027 (WIB)
                </span>
              )}
            </div>

            <h1 className="hero-stagger font-display font-bold text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.08] text-cocoa">
              {SITE_CONFIG.brand.name}{' '}
              <span className="relative inline-block text-berry">
                Build Activity
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 18"
                  fill="none"
                  className="absolute -bottom-2 left-0 w-full h-3.5"
                  preserveAspectRatio="none"
                >
                  <path
                    ref={squiggleRef}
                    d="M4 12C48 3 92 15 140 8C188 1 232 14 276 6"
                    stroke="#E9AE42"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="hero-stagger mt-6 text-base sm:text-lg text-muted font-semibold max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Centang aktivitas harianmu, <strong className="text-cocoa">Mochi si kucing chibi</strong> ikut
              tumbuh dari kardus sampai jadi Royal Cat. Tersedia{' '}
              <strong className="text-cocoa">Web App Habit Tracker gratis</strong> dan{' '}
              <strong className="text-cocoa">Template Google Sheets 2027</strong> sekali bayar.
            </p>

            {/* Dual Product CTAs */}
            <div className="hero-stagger mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                type="button"
                onClick={onOpenWebApp}
                className="hab-btn-mint w-full sm:w-auto px-6 py-3.5 text-base font-bold inline-flex items-center justify-center gap-2"
              >
                <LayoutDashboard className="w-5 h-5" />
                <span>Buka Web App Gratis</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={SITE_CONFIG.links.lynkCheckout}
                target="_blank"
                rel="noopener noreferrer"
                className="hab-btn-primary w-full sm:w-auto px-6 py-3.5 text-base font-bold inline-flex items-center justify-center gap-2"
              >
                <Sheet className="w-5 h-5" />
                <span>Ambil Google Sheets · {SITE_CONFIG.pricing.currentPrice}</span>
              </a>
            </div>

            {/* Live Scarcity Indicator */}
            <div className="hero-stagger mt-5 inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs sm:text-sm font-bold text-muted">
              <span className="inline-flex items-center gap-2 bg-white border-2 border-line rounded-full px-3.5 py-1.5 shadow-[0_3px_0_#FFD1B8]">
                <span className="w-2.5 h-2.5 rounded-full bg-mint slot-dot-pulse" />
                Sisa slot harga launching:{' '}
                <strong className="text-berry">
                  {SITE_CONFIG.pricing.remainingSlots}/{SITE_CONFIG.pricing.totalLaunchSlots}
                </strong>
              </span>
              <span className="text-muted">•</span>
              <span>Sekali bayar, tanpa langganan</span>
            </div>
          </div>

          {/* Right Interactive Mascot Stage */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center pt-4">
            <div className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] flex items-center justify-center">
              {/* Warm peach radial halo */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-gradient-to-br from-[#FFDFC9] via-[#FAD4DF]/70 to-[#FFF1CC] blur-[2px] border-4 border-white shadow-[0_12px_36px_rgba(200,75,107,0.14)]"
              />

              {/* 4 Orbiting Cat Mood Faces */}
              <div className="absolute -top-2 left-6 cat-orbit-1 z-10">
                <div className="p-1 bg-white rounded-full shadow-[0_4px_0_#FFD1B8]">
                  <MochiMoodFace mood="luar-biasa" size={48} />
                </div>
              </div>
              <div className="absolute top-10 -right-2 cat-orbit-2 z-10">
                <div className="p-1 bg-white rounded-full shadow-[0_4px_0_#FFD1B8]">
                  <MochiMoodFace mood="senang" size={46} />
                </div>
              </div>
              <div className="absolute bottom-10 -left-3 cat-orbit-3 z-10">
                <div className="p-1 bg-white rounded-full shadow-[0_4px_0_#FFD1B8]">
                  <MochiMoodFace mood="biasa" size={44} />
                </div>
              </div>
              <div className="absolute -bottom-1 right-8 cat-orbit-4 z-10">
                <div className="p-1 bg-white rounded-full shadow-[0_4px_0_#FFD1B8]">
                  <MochiMoodFace mood="kurang" size={44} />
                </div>
              </div>

              {/* Speech bubble on tap */}
              {showBubble && (
                <div
                  key={burstKey}
                  className="absolute -top-16 sm:-top-14 left-1/2 -translate-x-1/2 z-40 bg-white border-2 border-cocoa rounded-2xl px-4 py-2 text-xs sm:text-sm font-extrabold text-cocoa shadow-[0_5px_0_#FFD1B8] w-max max-w-[260px] text-center"
                >
                  {MEOW_MESSAGES[meowIdx]}
                </div>
              )}

              {/* Clickable Royal Mochi */}
              <button
                ref={catBtnRef}
                type="button"
                onClick={handleTapMochi}
                aria-label="Sapa Mochi si kucing chibi"
                className="relative z-20 group focus:outline-none focus-visible:ring-4 focus-visible:ring-berry/40 rounded-full cursor-pointer"
              >
                <MochiCatRig stage={6} size={250} className="drop-shadow-md" />
                <span className="mt-1 inline-flex items-center gap-1.5 bg-white border-2 border-line group-hover:border-berry rounded-full px-3.5 py-1 text-xs font-extrabold text-berry shadow-[0_3px_0_#FFD1B8] transition-colors">
                  🐾 ketuk Mochi
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
