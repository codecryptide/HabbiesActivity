import React, { useEffect, useState } from 'react';
import { Sparkles, ArrowUpRight, LayoutDashboard } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { MochiMoodFace } from '../cat/MochiCatRig';

interface NavbarProps {
  onOpenWebApp: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenWebApp }) => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 240 && currentY > lastY + 8) {
        setHidden(true);
      } else if (currentY < lastY - 6 || currentY <= 140) {
        setHidden(false);
      }
      lastY = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#mochi', label: 'Mochi' },
    { href: '#coba', label: 'Coba' },
    { href: '#fitur', label: 'Fitur' },
    { href: '#preview', label: 'Preview' },
    { href: '#harga', label: 'Harga' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header
      className={`fixed top-3 left-0 right-0 z-50 px-3 sm:px-5 transition-transform duration-300 ${
        hidden ? '-translate-y-24' : 'translate-y-0'
      }`}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto max-w-5xl bg-white/95 backdrop-blur-md border-2 border-line rounded-full px-3 sm:px-4 py-2 flex items-center justify-between gap-2 shadow-[0_6px_0_#FFD1B8,0_12px_28px_rgba(74,53,47,0.08)]"
      >
        <a href="#top" className="flex items-center gap-2.5 group shrink-0">
          <div className="transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6">
            <MochiMoodFace mood="senang" size={38} />
          </div>
          <div className="leading-tight">
            <span className="font-display font-bold text-lg text-cocoa block">
              {SITE_CONFIG.brand.name}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-berry hidden sm:block">
              {SITE_CONFIG.brand.tagline}
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-full text-sm font-bold text-muted hover:text-cocoa hover:bg-soft transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenWebApp}
            className="hab-btn-mint px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <LayoutDashboard className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Web App</span>
          </button>

          <a
            href={SITE_CONFIG.links.lynkCheckout}
            target="_blank"
            rel="noopener noreferrer"
            className="hab-btn-primary px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold inline-flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5 hidden sm:inline" />
            <span>Sheets</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </nav>
    </header>
  );
};
