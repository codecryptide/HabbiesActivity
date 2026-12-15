import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CatStage, SITE_CONFIG } from '../../config/siteConfig';
import { MochiCatRig } from '../cat/MochiCatRig';

gsap.registerPlugin(ScrollTrigger);

interface EvolutionShowcaseProps {
  sectionRef: React.RefObject<HTMLElement>;
}

export const EvolutionShowcase: React.FC<EvolutionShowcaseProps> = ({ sectionRef }) => {
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const catStageRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState<CatStage>(1);
  const prevStageRef = useRef<CatStage>(1);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pinWrapperRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: pinWrapperRef.current,
        start: 'top 92px',
        end: '+=1600',
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const next = (Math.min(6, Math.max(1, Math.floor(self.progress * 6) + 1))) as CatStage;
          if (next !== prevStageRef.current) {
            prevStageRef.current = next;
            setActiveStage(next);
          }
        },
      });
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!catStageRef.current) return;
    gsap.fromTo(
      catStageRef.current,
      { scale: 0.88, y: 12 },
      { scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.8)' }
    );
  }, [activeStage]);

  const currentInfo =
    SITE_CONFIG.evolutionStages.find((s) => s.level === activeStage) ??
    SITE_CONFIG.evolutionStages[0];

  const handleSelectStage = (lvl: CatStage) => {
    prevStageRef.current = lvl;
    setActiveStage(lvl);
  };

  return (
    <section id="mochi" ref={sectionRef} className="relative bg-soft/75 mt-8">
      {/* Top Cloud Wave Divider */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 -mb-1 block"
      >
        <path
          d="M0 72V36C120 72 240 0 360 28C480 56 600 4 720 34C840 64 960 8 1080 34C1200 60 1320 10 1440 36V72H0Z"
          fill="#FFEDE4"
          fillOpacity="0.75"
        />
      </svg>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="hab-chip mb-3">🐾 Kenalan sama Mochi</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.7rem] text-cocoa leading-tight">
            Setiap centang bikin Mochi tumbuh
          </h2>
          <p className="mt-3 text-muted font-semibold text-base sm:text-lg">
            Setiap habit punya kucing Mochi sendiri. Makin rajin kamu centang, makin tinggi levelnya.
            Scroll pelan-pelan atau klik tahapnya untuk melihat Mochi berevolusi.
          </p>
        </div>

        {/* Pinned 6-Stage Evolution Card */}
        <div ref={pinWrapperRef} className="pb-6">
          <div className="hab-card p-6 sm:p-10 relative overflow-hidden">
            {/* Soft stage background tint */}
            <div
              className="pointer-events-none absolute inset-0 transition-colors duration-500 opacity-50"
              style={{ backgroundColor: currentInfo.accentBg }}
            />

            <div className="relative z-10 grid md:grid-cols-12 gap-8 items-center">
              {/* Cat Showcase Stage */}
              <div className="md:col-span-6 flex flex-col items-center justify-center">
                <div
                  ref={catStageRef}
                  className="relative w-60 h-60 sm:w-72 sm:h-72 rounded-full bg-white border-4 border-peach flex items-center justify-center shadow-[0_10px_0_#FFD1B8]"
                >
                  <MochiCatRig stage={activeStage} size={235} />
                </div>

                {/* 6-Dot Interactive Progress Rail */}
                <div className="mt-6 flex items-center gap-2 sm:gap-2.5 flex-wrap justify-center">
                  {SITE_CONFIG.evolutionStages.map((s) => {
                    const isCurrent = s.level === activeStage;
                    const isReached = s.level <= activeStage;
                    return (
                      <button
                        key={s.level}
                        type="button"
                        onClick={() => handleSelectStage(s.level)}
                        className={`px-3 py-1.5 rounded-full font-display font-bold text-xs transition-all border-2 ${
                          isCurrent
                            ? 'bg-berry text-white border-berry-dark scale-105 shadow-[0_3px_0_#96304B]'
                            : isReached
                            ? 'bg-gold-soft text-cocoa border-gold'
                            : 'bg-white text-muted border-line hover:border-peach'
                        }`}
                      >
                        Lv.{s.level}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stage Story Copy */}
              <div className="md:col-span-6 text-center md:text-left">
                <div className="inline-flex items-center gap-2 bg-white border-2 border-peach rounded-full px-4 py-1 text-xs font-extrabold text-berry mb-3 shadow-[0_3px_0_#FFD1B8]">
                  <span>{currentInfo.badge} dari 6</span>
                  <span>•</span>
                  <span>Minimal {currentInfo.minChecks} centang</span>
                </div>

                <h3 className="font-display font-bold text-3xl sm:text-4xl text-cocoa">
                  {currentInfo.name}
                </h3>

                <p className="mt-3 text-base sm:text-lg text-muted font-semibold leading-relaxed">
                  {currentInfo.description}
                </p>

                {/* Progress Bar toward Royal Mochi */}
                <div className="mt-6 bg-white/90 border-2 border-line rounded-2xl p-4">
                  <div className="flex items-center justify-between text-xs font-extrabold text-muted mb-2">
                    <span>Progres Evolusi Mochi</span>
                    <span className="text-berry">{Math.round((activeStage / 6) * 100)}%</span>
                  </div>
                  <div className="h-3.5 w-full rounded-full bg-cream border border-line overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-mint via-gold to-berry transition-all duration-500"
                      style={{ width: `${(activeStage / 6) * 100}%` }}
                    />
                  </div>
                </div>

                <p className="mt-4 text-xs font-bold text-muted hidden lg:block">
                  ↓ Terus scroll ke bawah untuk melihat level berikutnya
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Anti-Abandonment Sulking Warning Card */}
        <div className="mt-10 hab-card p-6 sm:p-8 bg-gradient-to-br from-white via-[#F6FAFF] to-[#EAF2FF] border-sky/60">
          <div className="grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 flex justify-center">
              <div className="w-48 h-48 sm:w-52 sm:h-52 rounded-full bg-white border-4 border-sky/50 flex items-center justify-center shadow-[0_8px_0_#C8DCF8]">
                <MochiCatRig variant="sulking" size={190} />
              </div>
            </div>
            <div className="md:col-span-8 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 font-display font-bold text-xs uppercase tracking-wider px-3.5 py-1 rounded-full bg-sky-soft text-sky-dark border-2 border-sky/50 mb-3">
                🌧️ Eits, hati-hati
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-cocoa">
                Tiga hari nggak ada centang? Mochi ngambek.
              </h3>
              <p className="mt-2.5 text-muted font-semibold text-base leading-relaxed">
                Baik di <strong className="text-cocoa">Web App Habbies</strong> maupun di{' '}
                <strong className="text-cocoa">Dashboard Google Sheets</strong>, Mochi utama akan
                cemberut di bawah awan hujan kalau kamu bolos 3 hari berturut-turut. Cukup 1 centang
                kecil saja, awan hujannya langsung pergi dan Mochi tersenyum lagi!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cloud Wave Divider */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 -mt-1 block rotate-180"
      >
        <path
          d="M0 72V36C120 72 240 0 360 28C480 56 600 4 720 34C840 64 960 8 1080 34C1200 60 1320 10 1440 36V72H0Z"
          fill="#FFEDE4"
          fillOpacity="0.75"
        />
      </svg>
    </section>
  );
};
