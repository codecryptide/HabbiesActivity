import React, { useState } from 'react';
import { ArrowUpRight, LayoutDashboard, Github } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { MochiCatRig } from '../cat/MochiCatRig';

interface FooterAndStickyCtaProps {
  onOpenWebApp: () => void;
  footerRef: React.RefObject<HTMLElement>;
  showStickyCta: boolean;
}

export const FooterAndStickyCta: React.FC<FooterAndStickyCtaProps> = ({
  onOpenWebApp,
  footerRef,
  showStickyCta,
}) => {
  const [purrCount, setPurrCount] = useState(0);

  return (
    <>
      <footer
        ref={footerRef}
        className="relative overflow-hidden bg-gradient-to-b from-[#FFF7EC] via-[#FFE2D1] to-[#F9C6D2] pt-16 pb-10 mt-10"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <button
            type="button"
            onClick={() => setPurrCount((c) => c + 1)}
            aria-label="Sapa Mochi di footer"
            className="mx-auto inline-block transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <MochiCatRig stage={6} size={175} />
          </button>
          {purrCount > 0 && (
            <p className="text-xs font-extrabold text-berry mb-2">
              🐾 Mochi purr {purrCount}x! Semangat bangun kebiasaan baru!
            </p>
          )}

          <h2 className="font-display font-bold text-3xl sm:text-5xl text-cocoa leading-tight">
            Yuk, mulai bangun aktivitas bareng Mochi
          </h2>
          <p className="mt-3 text-base sm:text-lg font-semibold text-cocoa/80 max-w-xl mx-auto">
            Langkah kecil setiap hari akan membentuk dirimu di 2027. Pilih mulai dari Web App gratis
            atau langsung koleksi Google Sheets-nya.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onOpenWebApp}
              className="hab-btn-mint w-full sm:w-auto px-6 py-3.5 text-base font-bold inline-flex items-center justify-center gap-2"
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Buka Web App Gratis</span>
            </button>

            <a
              href={SITE_CONFIG.links.lynkCheckout}
              target="_blank"
              rel="noopener noreferrer"
              className="hab-btn-primary w-full sm:w-auto px-6 py-3.5 text-base font-bold inline-flex items-center justify-center gap-2"
            >
              <span>Ambil Google Sheets · {SITE_CONFIG.pricing.currentPrice}</span>
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* 3-Layer Procedural SVG Cloud Banks & Giant Wordmark */}
        <div className="relative mt-14 pt-6">
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-16 sm:h-24 block"
          >
            <path
              d="M0 120V64C120 12 240 94 360 56C480 18 600 84 720 44C840 4 960 88 1080 50C1200 12 1320 76 1440 48V120H0Z"
              fill="#FFD1B8"
              opacity="0.7"
            />
            <path
              d="M0 120V82C160 36 300 105 460 72C620 39 780 104 940 68C1100 32 1280 96 1440 70V120H0Z"
              fill="#FFF7EC"
              opacity="0.92"
            />
          </svg>

          <div className="bg-[#FFF7EC] px-4 sm:px-6 pb-4">
            <div className="max-w-6xl mx-auto text-center">
              <div
                aria-hidden="true"
                className="font-display font-bold text-6xl sm:text-8xl md:text-[7rem] tracking-tight text-peach/70 select-none leading-none -mt-4 mb-5"
              >
                {SITE_CONFIG.brand.name}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t-2 border-line text-xs sm:text-sm font-bold text-muted">
                <div>
                  © {SITE_CONFIG.brand.copyrightYear} {SITE_CONFIG.brand.fullName} · Lisensi pemakaian pribadi
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={SITE_CONFIG.links.lynkCheckout}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-berry transition-colors inline-flex items-center gap-1"
                  >
                    Lynk.id <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={SITE_CONFIG.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-berry transition-colors inline-flex items-center gap-1"
                  >
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Smart Floating Sticky Bottom CTA */}
      <div
        className={`fixed bottom-4 left-0 right-0 z-40 px-4 pointer-events-none transition-all duration-300 ${
          showStickyCta ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'
        }`}
      >
        <div className="pointer-events-auto max-w-xl mx-auto bg-white/95 backdrop-blur-md border-2 border-peach rounded-full px-3.5 py-2 flex items-center justify-between gap-2 shadow-[0_6px_0_#FFD1B8,0_16px_32px_rgba(74,53,47,0.16)]">
          <div className="pl-2 leading-tight hidden sm:block">
            <div className="font-display font-bold text-sm text-cocoa">
              Habbies · {SITE_CONFIG.pricing.currentPrice}
            </div>
            <div className="text-[11px] font-bold text-muted">
              Sisa {SITE_CONFIG.pricing.remainingSlots}/{SITE_CONFIG.pricing.totalLaunchSlots} slot launching
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onOpenWebApp}
              className="hab-btn-mint flex-1 sm:flex-initial px-4 py-2 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Web App</span>
            </button>
            <a
              href={SITE_CONFIG.links.lynkCheckout}
              target="_blank"
              rel="noopener noreferrer"
              className="hab-btn-primary flex-1 sm:flex-initial px-4 py-2 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1"
            >
              <span>Ambil Sheets</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
