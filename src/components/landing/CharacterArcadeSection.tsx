import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BatteryLow, Sparkles, Zap } from 'lucide-react';
import { CatStage, SITE_CONFIG, getStageInfo } from '../../config/siteConfig';
import { KikoCatRig } from '../cat/KikoCatRig';

export const CharacterArcadeSection: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<CatStage>(4);
  const [isMeltedMode, setIsMeltedMode] = useState(false);
  const stageVisualRef = useRef<HTMLDivElement>(null);

  const stageInfo = getStageInfo(selectedStage);

  useEffect(() => {
    if (!stageVisualRef.current) return;
    gsap.fromTo(
      stageVisualRef.current,
      { scale: 0.86, rotate: -4 },
      { scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(1.7)' }
    );
  }, [selectedStage, isMeltedMode]);

  return (
    <section
      id="kiko"
      className="py-16 sm:py-24 px-4 sm:px-6 border-y-[2.5px] border-ink bg-butter-soft/55"
    >
      <div className="max-w-7xl mx-auto">
        {/* Asymmetric Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold bg-butter border-2 border-ink px-3 py-1 rounded-lg shadow-[3px_3px_0_#16192C] mb-3">
              🎮 CHARACTER ROSTER · 6 FORM AKTIVITAS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              Kenalan sama <span className="text-tangerine">Kiko</span>, partner
              <br className="hidden sm:inline" /> bangun kebiasaanmu
            </h2>
          </div>
          <p className="text-slateink font-semibold text-sm sm:text-base max-w-md">
            Bukan sekadar ceklis membosankan. Setiap aktivitas menumbuhkan Kiko lewat 6 gaya unik—tapi
            kalau kamu bolos 3 hari, Kiko bakal <strong className="text-ink">meleleh 0% baterai!</strong>
          </p>
        </div>

        {/* Main Arcade Split Grid */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Featured Collectible Card (5 cols) */}
          <div className="lg:col-span-5 sticker-card overflow-hidden flex flex-col justify-between bg-white">
            {/* Active vs Melted Switcher Bar */}
            <div className="p-3 bg-ink flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setIsMeltedMode(false)}
                className={`flex-1 py-1.5 px-3 rounded-lg font-mono text-xs font-bold transition-all inline-flex items-center justify-center gap-1.5 ${
                  !isMeltedMode
                    ? 'bg-matcha text-ink'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>MODE AKTIF</span>
              </button>
              <button
                type="button"
                onClick={() => setIsMeltedMode(true)}
                className={`flex-1 py-1.5 px-3 rounded-lg font-mono text-xs font-bold transition-all inline-flex items-center justify-center gap-1.5 ${
                  isMeltedMode
                    ? 'bg-tangerine text-white'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <BatteryLow className="w-3.5 h-3.5" />
                <span>BOLOS 3 HARI</span>
              </button>
            </div>

            {/* Big Character Visual */}
            <div
              className="flex-1 p-6 flex flex-col items-center justify-center text-center transition-colors duration-300 relative"
              style={{ backgroundColor: isMeltedMode ? '#FFE4D9' : stageInfo.cardBg }}
            >
              <div className="absolute top-4 left-4 font-mono text-xs font-bold bg-white border-2 border-ink px-2.5 py-1 rounded-lg shadow-[2px_2px_0_#16192C]">
                {isMeltedMode ? 'STATUS: 0%' : stageInfo.badge}
              </div>
              <div className="absolute top-4 right-4 font-display font-extrabold text-xs bg-ink text-butter px-2.5 py-1 rounded-lg rotate-2">
                {isMeltedMode ? 'MELELEH!' : stageInfo.popWord}
              </div>

              <div ref={stageVisualRef} className="my-4">
                <KikoCatRig
                  stage={selectedStage}
                  variant={isMeltedMode ? 'melted' : 'evolution'}
                  size={235}
                />
              </div>
            </div>

            {/* Card Footer Spec Sheet */}
            <div className="p-5 bg-white border-t-[2.5px] border-ink">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display font-extrabold text-2xl text-ink">
                  {isMeltedMode ? 'Kiko Meleleh 0%' : stageInfo.name}
                </h3>
                <span className="font-mono text-xs font-bold bg-paper border-2 border-ink px-2.5 py-1 rounded-lg">
                  {isMeltedMode ? '3 hari kosong' : `≥ ${stageInfo.minChecks} centang`}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slateink leading-relaxed">
                {isMeltedMode
                  ? 'Ups! Kalau 3 hari berturut-turut nggak ada satu pun aktivitas yang dicentang, Kiko langsung meleleh kehabisan baterai. Cukup 1 centang kecil biar Kiko bangkit lagi!'
                  : stageInfo.description}
              </p>
            </div>
          </div>

          {/* Right 2x3 Collectible Roster Selector (7 cols) */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {SITE_CONFIG.evolutionStages.map((s) => {
              const isSelected = !isMeltedMode && selectedStage === s.level;
              return (
                <button
                  key={s.level}
                  type="button"
                  onClick={() => {
                    setIsMeltedMode(false);
                    setSelectedStage(s.level);
                  }}
                  className={`text-left rounded-[20px] border-[2.5px] border-ink p-4 flex flex-col justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white -translate-y-1 shadow-[6px_6px_0_#16192C] ring-4 ring-butter'
                      : 'bg-white/90 hover:bg-white shadow-[3px_3px_0_#16192C] hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 w-full">
                    <span className="font-mono text-[11px] font-bold bg-ink text-white px-2 py-0.5 rounded-md">
                      {s.badge}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-slateink">
                      {s.trait}
                    </span>
                  </div>

                  <div
                    className="my-3 rounded-2xl border-2 border-ink/15 flex items-center justify-center py-2"
                    style={{ backgroundColor: s.cardBg }}
                  >
                    <KikoCatRig stage={s.level} size={104} />
                  </div>

                  <div>
                    <div className="font-display font-extrabold text-base text-ink leading-tight">
                      {s.name}
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] font-bold text-slateink">
                      <span>Min. {s.minChecks}x ceklis</span>
                      {isSelected && <Sparkles className="w-3.5 h-3.5 text-tangerine" />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
