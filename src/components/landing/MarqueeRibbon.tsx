import React from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';

export const MarqueeRibbon: React.FC = () => {
  const items = [...SITE_CONFIG.marqueeItems, ...SITE_CONFIG.marqueeItems];

  return (
    <div className="relative py-4 overflow-hidden select-none -rotate-[1.2deg] scale-[1.02] my-2">
      <div className="bg-soft border-y-2 border-peach py-3 shadow-[0_6px_0_rgba(255,209,184,0.45)]">
        <div className="animate-hab-marquee flex items-center gap-6">
          {items.map((text, idx) => (
            <div key={idx} className="flex items-center gap-6 shrink-0">
              <span className="font-display font-semibold text-sm sm:text-base text-cocoa whitespace-nowrap">
                {text}
              </span>
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                className="shrink-0"
              >
                <path
                  d="M10 1L12.3 7.7L19 10L12.3 12.3L10 19L7.7 12.3L1 10L7.7 7.7L10 1Z"
                  fill="#E9AE42"
                />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
