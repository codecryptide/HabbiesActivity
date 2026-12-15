import React from 'react';
import {
  ArrowRight,
  BatteryLow,
  CalendarHeart,
  FileSpreadsheet,
  LayoutDashboard,
  Target,
  Zap,
} from 'lucide-react';
import { KikoCatRig, KikoMoodSticker } from '../cat/KikoCatRig';

interface BentoFeatureWallProps {
  onOpenWebApp: () => void;
}

export const BentoFeatureWall: React.FC<BentoFeatureWallProps> = ({ onOpenWebApp }) => {
  return (
    <section
      id="fitur"
      className="py-16 sm:py-24 px-4 sm:px-6 border-y-[2.5px] border-ink bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold bg-cobalt-soft border-2 border-ink px-3 py-1 rounded-lg shadow-[3px_3px_0_#16192C] mb-3">
              ⚡ BENTO FITUR · DUA PRODUK SATU EKOSISTEM
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              Kenapa Habbies beda dari tracker biasa?
            </h2>
          </div>
          <p className="text-slateink font-semibold text-sm sm:text-base max-w-md">
            Dirancang agar aktivitas harian terasa seperti menaikkan level karakter di game santai—cepat
            di Web App, rapi mendalam di Google Sheets.
          </p>
        </div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Wide 7-col Cobalt/Matcha Hero Feature */}
          <div className="md:col-span-7 sticker-card sticker-card-hover p-6 sm:p-7 bg-cobalt text-white flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold bg-butter text-ink border-2 border-ink px-2.5 py-0.5 rounded-lg">
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  WEB APP NYATA
                </span>
                <h3 className="mt-3 font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                  Buka browser, langsung centang. Tanpa login &amp; gratis selamanya.
                </h3>
                <p className="mt-2.5 text-sm sm:text-base font-medium text-white/90 max-w-lg leading-relaxed">
                  Tambah habit bebas, pilih ikon &amp; kategori, lacak streak otomatis, dan ekspor data ke
                  JSON atau CSV kapan saja. Semua tersimpan lokal dengan aman di perangkatmu.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-white/20">
              <div className="flex items-center gap-2 font-mono text-xs font-bold">
                <span className="bg-white/15 px-2.5 py-1 rounded-lg">CRUD Habit</span>
                <span className="bg-white/15 px-2.5 py-1 rounded-lg">Auto-Save</span>
                <span className="bg-white/15 px-2.5 py-1 rounded-lg">Export CSV</span>
              </div>
              <button
                type="button"
                onClick={onOpenWebApp}
                className="pop-btn pop-btn-butter px-4 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <span>Coba Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2: 5-col Butter Evolution Feature */}
          <div className="md:col-span-5 sticker-card sticker-card-hover p-6 bg-butter flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold bg-white text-ink border-2 border-ink px-2.5 py-0.5 rounded-lg">
                <Zap className="w-3.5 h-3.5 text-tangerine" />
                PER-HABIT XP
              </span>
              <h3 className="mt-3 font-display font-extrabold text-2xl text-ink">
                Setiap habit punya Kiko sendiri
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-ink/80">
                Habit minum air bisa sudah Lv.6 Legend, sementara habit membaca baru mulai Lv.2
                Pemanasan—semua progres terlihat jelas!
              </p>
            </div>
            <div className="mt-4 bg-white border-2 border-ink rounded-2xl p-3 flex items-center justify-around">
              <KikoCatRig stage={1} size={64} />
              <span className="font-mono font-bold text-tangerine">→</span>
              <KikoCatRig stage={4} size={70} />
              <span className="font-mono font-bold text-tangerine">→</span>
              <KikoCatRig stage={6} size={76} />
            </div>
          </div>

          {/* Card 3: 4-col Tangerine-soft Melted Anti-Skip */}
          <div className="md:col-span-4 sticker-card sticker-card-hover p-6 bg-tangerine-soft flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold bg-white border-2 border-ink px-2.5 py-0.5 rounded-lg text-tangerine-deep">
                <BatteryLow className="w-3.5 h-3.5" />
                ANTI-MALAS
              </span>
              <h3 className="mt-3 font-display font-extrabold text-xl text-ink">
                Kiko Meleleh 0% Baterai
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-slateink">
                Bolos 3 hari? Kiko meleleh dramatis di Dashboard sampai kamu klik 1 ceklis lagi!
              </p>
            </div>
            <div className="mt-4 flex justify-center">
              <KikoCatRig variant="melted" size={115} />
            </div>
          </div>

          {/* Card 4: 4-col Matcha-soft Mood Stickers */}
          <div className="md:col-span-4 sticker-card sticker-card-hover p-6 bg-matcha-soft flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold bg-white border-2 border-ink px-2.5 py-0.5 rounded-lg text-matcha-deep">
                <CalendarHeart className="w-3.5 h-3.5" />
                MOOD STIKER
              </span>
              <h3 className="mt-3 font-display font-extrabold text-xl text-ink">
                Kalender Emosi Harian
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-slateink">
                Rekam 5 stiker ekspresi Kiko + catatan singkat untuk mengenali pola energimu tiap bulan.
              </p>
            </div>
            <div className="mt-4 bg-white border-2 border-ink rounded-2xl p-2.5 flex items-center justify-around">
              <KikoMoodSticker mood="luar-biasa" size={40} />
              <KikoMoodSticker mood="senang" size={40} />
              <KikoMoodSticker mood="biasa" size={40} />
              <KikoMoodSticker mood="kurang" size={40} />
              <KikoMoodSticker mood="sedih" size={40} />
            </div>
          </div>

          {/* Card 5: 4-col Lilac-soft 2027 Resolutions */}
          <div className="md:col-span-4 sticker-card sticker-card-hover p-6 bg-lilac-soft flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold bg-white border-2 border-ink px-2.5 py-0.5 rounded-lg text-ink">
                <Target className="w-3.5 h-3.5 text-cobalt" />
                RESOLUSI 2027
              </span>
              <h3 className="mt-3 font-display font-extrabold text-xl text-ink">
                Pecah Target per Bulan
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-slateink">
                Tulis alasan "Kenapa ini penting?" dan centang progres Jan–Des dengan bar otomatis.
              </p>
            </div>
            <div className="mt-4 bg-white border-2 border-ink rounded-2xl p-3 space-y-2">
              <div className="flex justify-between font-mono text-[11px] font-bold text-ink">
                <span>🎯 12 Buku 2027</span>
                <span className="text-cobalt">75%</span>
              </div>
              <div className="h-2.5 bg-paper border border-ink rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-cobalt" />
              </div>
              <div className="grid grid-cols-6 gap-1 pt-0.5">
                {['J', 'F', 'M', 'A', 'M', 'J'].map((m, i) => (
                  <span
                    key={i}
                    className={`text-center font-mono text-[10px] font-bold py-0.5 rounded border border-ink ${
                      i < 4 ? 'bg-matcha text-white' : 'bg-paper text-slateink'
                    }`}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 6: Full-width 12-col Google Sheets Bridge Banner */}
          <div className="md:col-span-12 sticker-card p-6 bg-paper flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-matcha border-2 border-ink flex items-center justify-center text-white shrink-0 shadow-[3px_3px_0_#16192C]">
                <FileSpreadsheet className="w-7 h-7" />
              </div>
              <div>
                <div className="font-mono text-xs font-bold text-matcha-deep uppercase">
                  SINKRON &amp; FLEKSIBEL · GOOGLE SHEETS + APPS SCRIPT
                </div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-ink">
                  Data Web App bisa diekspor ke CSV, atau langsung pakai Template Google Sheets 2027
                </h3>
                <p className="text-sm font-semibold text-slateink mt-0.5">
                  Cocok untuk kamu yang suka akses cepat dari Web App di HP, lalu review mendalam setahun
                  penuh di Google Sheets laptop/iPad.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs font-bold shrink-0 flex-wrap">
              <span className="bg-white border-2 border-ink px-3 py-1.5 rounded-xl">Laptop</span>
              <span className="bg-white border-2 border-ink px-3 py-1.5 rounded-xl">iPad</span>
              <span className="bg-white border-2 border-ink px-3 py-1.5 rounded-xl">Android / iOS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
