import React, { useState } from 'react';
import { ArrowUpRight, Github, LayoutDashboard } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { KikoCatRig } from '../cat/KikoCatRig';

interface GraphicInkFooterProps {
  onOpenWebApp: () => void;
}

export const GraphicInkFooter: React.FC<GraphicInkFooterProps> = ({ onOpenWebApp }) => {
  const [highFives, setHighFives] = useState(0);

  return (
    <footer className="bg-ink text-white border-t-[3px] border-ink pt-16 pb-10 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Top Action Banner */}
        <div className="grid lg:grid-cols-12 gap-8 items-center pb-12 border-b-2 border-white/15">
          <div className="lg:col-span-8">
            <span className="inline-flex font-mono text-xs font-bold bg-butter text-ink px-3 py-1 rounded-lg -rotate-1">
              🚀 SIAP MULAI HARI INI?
            </span>
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl leading-tight text-white">
              Mulai 1 aktivitas kecil bareng{' '}
              <span className="text-butter">Kiko</span> sekarang.
            </h2>
            <p className="mt-3 text-base text-white/75 font-medium max-w-xl">
              Konsistensi nggak harus terasa kaku. Coba Web App gratis langsung di browser atau
              miliki juga Google Sheets 2027-nya via Lynk.id.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenWebApp}
                className="pop-btn pop-btn-matcha px-6 py-3.5 text-base inline-flex items-center justify-center gap-2 border-white"
              >
                <LayoutDashboard className="w-5 h-5" />
                <span>Buka Web App Gratis</span>
              </button>

              <a
                href={SITE_CONFIG.links.lynkCheckout}
                target="_blank"
                rel="noopener noreferrer"
                className="pop-btn pop-btn-butter px-6 py-3.5 text-base inline-flex items-center justify-center gap-2"
              >
                <span>Ambil Google Sheets · {SITE_CONFIG.pricing.currentPrice}</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setHighFives((n) => n + 1)}
              aria-label="Tos bareng Kiko"
              className="p-4 rounded-[28px] bg-butter border-[3px] border-white/90 shadow-[6px_6px_0_#10B981] hover:-translate-y-1 transition-transform cursor-pointer"
            >
              <KikoCatRig stage={6} size={170} />
            </button>
            <span className="mt-3 font-mono text-xs font-bold text-butter">
              {highFives > 0 ? `🐾 HIGH-FIVE x${highFives}! GASPOL!` : 'KLIK KIKO BUAT HIGH-FIVE!'}
            </span>
          </div>
        </div>

        {/* Bold Typographic Brand Wordmark */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-display font-extrabold text-5xl sm:text-7xl tracking-tight text-white/15 select-none leading-none">
            HABBIES
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 text-xs sm:text-sm font-semibold text-white/75">
            <span>
              © {SITE_CONFIG.brand.copyrightYear} {SITE_CONFIG.brand.fullName}
            </span>
            <span className="hidden sm:inline text-white/30">•</span>
            <div className="flex items-center gap-4">
              <a
                href={SITE_CONFIG.links.lynkCheckout}
                target="_blank"
                rel="noopener noreferrer"
                className="text-butter hover:underline inline-flex items-center gap-1 font-mono text-xs font-bold"
              >
                LYNK.ID <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_CONFIG.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-matcha hover:underline inline-flex items-center gap-1 font-mono text-xs font-bold"
              >
                <Github className="w-4 h-4" /> GITHUB
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
