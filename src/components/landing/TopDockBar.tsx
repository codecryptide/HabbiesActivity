import React from 'react';
import { ArrowUpRight, LayoutDashboard, Zap } from 'lucide-react';
import { SITE_CONFIG, getDaysUntil2027WIB } from '../../config/siteConfig';
import { KikoMoodSticker } from '../cat/KikoCatRig';

interface TopDockBarProps {
  onOpenWebApp: () => void;
}

export const TopDockBar: React.FC<TopDockBarProps> = ({ onOpenWebApp }) => {
  const daysLeft = getDaysUntil2027WIB();

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-md border-b-[2.5px] border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        {/* Left Brand Stamp */}
        <a href="#top" className="flex items-center gap-2.5 group shrink-0">
          <div className="transition-transform duration-150 group-hover:-rotate-6 group-hover:scale-105">
            <KikoMoodSticker mood="senang" size={40} />
          </div>
          <div className="leading-none">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-extrabold text-xl tracking-tight text-ink">
                {SITE_CONFIG.brand.name}
              </span>
              <span className="hidden sm:inline-block font-mono text-[10px] font-bold bg-butter border-2 border-ink px-1.5 py-0.5 rounded-md -rotate-2">
                v2.7
              </span>
            </div>
            <span className="text-[11px] font-bold text-slateink block mt-0.5">
              {SITE_CONFIG.brand.tagline}
            </span>
          </div>
        </a>

        {/* Center Navigation Links */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1">
          {[
            { href: '#kiko', label: 'Karakter Kiko' },
            { href: '#sandbox', label: 'Sandbox & Preview' },
            { href: '#fitur', label: 'Fitur Bento' },
            { href: '#harga', label: 'Pass & Harga' },
            { href: '#faq', label: 'FAQ' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 rounded-xl text-sm font-bold text-slateink hover:text-ink hover:bg-butter-soft transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {daysLeft > 0 && (
            <span className="hidden xl:inline-flex items-center gap-1.5 font-mono text-xs font-bold bg-cobalt-soft border-2 border-ink px-2.5 py-1 rounded-lg text-ink">
              <Zap className="w-3.5 h-3.5 text-cobalt" />
              H-{daysLeft} KE 2027
            </span>
          )}

          <button
            type="button"
            onClick={onOpenWebApp}
            className="pop-btn pop-btn-matcha px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm inline-flex items-center gap-1.5"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Web App</span>
          </button>

          <a
            href={SITE_CONFIG.links.lynkCheckout}
            target="_blank"
            rel="noopener noreferrer"
            className="pop-btn pop-btn-tangerine px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm inline-flex items-center gap-1"
          >
            <span>Sheets</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
};
