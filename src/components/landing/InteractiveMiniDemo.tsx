import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import {
  CatStage,
  MoodId,
  SITE_CONFIG,
  getMoodInfo,
  getStageInfo,
} from '../../config/siteConfig';
import { MochiCatRig, MochiMoodFace } from '../cat/MochiCatRig';

interface InteractiveMiniDemoProps {
  onOpenWebApp: () => void;
}

export const InteractiveMiniDemo: React.FC<InteractiveMiniDemoProps> = ({
  onOpenWebApp,
}) => {
  const [checkedIds, setCheckedIds] = useState<string[]>(['d1']);
  const [selectedMood, setSelectedMood] = useState<MoodId>('senang');
  const [sparkles, setSparkles] = useState<number>(0);

  const habitCatRef = useRef<HTMLDivElement>(null);
  const moodCatRef = useRef<HTMLDivElement>(null);

  const checkedCount = checkedIds.length;
  // Map 0..5 demo checkmarks cleanly across stages 1..6
  const demoStage = Math.min(6, Math.max(1, checkedCount + 1)) as CatStage;
  const stageInfo = getStageInfo(demoStage);
  const moodInfo = getMoodInfo(selectedMood);

  const toggleHabit = (id: string) => {
    const willCheck = !checkedIds.includes(id);
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );

    if (willCheck) {
      setSparkles((s) => s + 1);
    }

    if (habitCatRef.current) {
      gsap.fromTo(
        habitCatRef.current,
        { scaleX: willCheck ? 1.15 : 0.94, scaleY: willCheck ? 0.86 : 1.04 },
        { scaleX: 1, scaleY: 1, duration: 0.6, ease: 'elastic.out(1.15, 0.45)' }
      );
    }
  };

  const handleSelectMood = (mood: MoodId) => {
    setSelectedMood(mood);
    if (moodCatRef.current) {
      gsap.fromTo(
        moodCatRef.current,
        { rotate: -12, scale: 0.88 },
        { rotate: 0, scale: 1, duration: 0.55, ease: 'elastic.out(1.2, 0.45)' }
      );
    }
  };

  return (
    <section id="coba" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="hab-chip mb-3">✨ Coba langsung di sini</span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-cocoa leading-tight">
          Centang aktivitas, lihat Mochi naik level
        </h2>
        <p className="mt-3 text-muted font-semibold text-base sm:text-lg">
          Ini versi mini dari Habbies. Coba centang habit di bawah, pilih mood kamu hari ini, lalu
          buka Web App penuhnya secara gratis!
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Habit Card */}
        <div className="lg:col-span-7 hab-card p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-cocoa">
                  Habit hari ini
                </h3>
                <p className="text-xs sm:text-sm font-bold text-muted">
                  {checkedCount}/{SITE_CONFIG.demoHabits.length} tercentang ·{' '}
                  <span className="text-berry">{stageInfo.badge} ({stageInfo.name})</span>
                </p>
              </div>

              {/* Mini Evolving Mochi */}
              <div className="relative">
                <div
                  ref={habitCatRef}
                  className="w-24 h-24 rounded-2xl bg-soft border-2 border-peach flex items-center justify-center shadow-[0_4px_0_#FFD1B8]"
                >
                  <MochiCatRig stage={demoStage} size={92} />
                </div>
                {sparkles > 0 && (
                  <span
                    key={sparkles}
                    className="pointer-events-none absolute -top-2 -right-2 text-lg animate-ping"
                  >
                    ✨
                  </span>
                )}
              </div>
            </div>

            {/* Live Progress Bar */}
            <div className="h-3.5 w-full rounded-full bg-cream border-2 border-line overflow-hidden mb-5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-mint via-gold to-berry transition-all duration-300"
                style={{ width: `${(checkedCount / SITE_CONFIG.demoHabits.length) * 100}%` }}
              />
            </div>

            {/* 5 Interactive Habit Toggles */}
            <div className="space-y-2.5">
              {SITE_CONFIG.demoHabits.map((habit) => {
                const isDone = checkedIds.includes(habit.id);
                return (
                  <button
                    key={habit.id}
                    type="button"
                    onClick={() => toggleHabit(habit.id)}
                    className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border-2 transition-all ${
                      isDone
                        ? 'bg-mint-soft/75 border-mint text-cocoa shadow-[0_3px_0_#6AB894]'
                        : 'bg-cream/60 border-line text-cocoa hover:border-peach hover:bg-soft/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors shrink-0 ${
                          isDone
                            ? 'bg-mint border-mint-dark text-white'
                            : 'bg-white border-line text-transparent'
                        }`}
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </span>
                      <span className="text-lg">{habit.icon}</span>
                      <span
                        className={`font-bold text-sm sm:text-base ${
                          isDone ? 'line-through text-muted' : 'text-cocoa'
                        }`}
                      >
                        {habit.name}
                      </span>
                    </div>

                    {!isDone && habit.nudge && (
                      <span className="text-[11px] font-extrabold text-berry bg-white border border-peach px-2.5 py-0.5 rounded-full shrink-0">
                        {habit.nudge}
                      </span>
                    )}
                    {isDone && (
                      <span className="text-xs font-extrabold text-mint-dark shrink-0">+1 Lv</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t-2 border-dashed border-line flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs sm:text-sm font-bold text-muted">
              Mau tambah habit sendiri &amp; simpan streak harian?
            </span>
            <button
              type="button"
              onClick={onOpenWebApp}
              className="hab-btn-mint px-4 py-2 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Lanjut ke Web App Penuh</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mood Card */}
        <div
          className="lg:col-span-5 hab-card p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300"
          style={{ backgroundColor: moodInfo.softBg }}
        >
          <div>
            <span className="inline-flex items-center gap-1.5 bg-white border-2 border-line rounded-full px-3 py-1 text-xs font-extrabold text-cocoa mb-3">
              🐱 Mood hari ini
            </span>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-cocoa">
              Bagaimana perasaanmu sekarang?
            </h3>

            <div className="my-6 flex flex-col items-center text-center">
              <div
                ref={moodCatRef}
                className="w-36 h-36 rounded-full bg-white border-4 border-white flex items-center justify-center shadow-[0_8px_0_rgba(74,53,47,0.08)]"
              >
                <MochiMoodFace mood={selectedMood} size={116} />
              </div>
              <p className="mt-4 font-display font-bold text-2xl text-cocoa">
                {moodInfo.label}
              </p>
              <p className="text-sm font-bold text-muted mt-1">{moodInfo.tagline}</p>
            </div>
          </div>

          {/* 5 Mood Radio Pills */}
          <div role="radiogroup" aria-label="Pilih mood hari ini" className="grid grid-cols-5 gap-2">
            {SITE_CONFIG.moods.map((m) => {
              const active = m.id === selectedMood;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => handleSelectMood(m.id)}
                  className={`flex flex-col items-center p-2 rounded-2xl border-2 transition-all ${
                    active
                      ? 'bg-white border-cocoa -translate-y-1 shadow-[0_4px_0_#4A352F]'
                      : 'bg-white/75 border-white hover:bg-white hover:border-peach'
                  }`}
                >
                  <MochiMoodFace mood={m.id} size={36} />
                  <span className="mt-1.5 text-[10px] sm:text-[11px] font-extrabold text-cocoa leading-tight text-center">
                    {m.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
