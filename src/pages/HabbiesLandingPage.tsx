import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from '../components/landing/Navbar';
import { HeroSection } from '../components/landing/HeroSection';
import { MarqueeRibbon } from '../components/landing/MarqueeRibbon';
import { EvolutionShowcase } from '../components/landing/EvolutionShowcase';
import { InteractiveMiniDemo } from '../components/landing/InteractiveMiniDemo';
import { FeaturesAndPreview } from '../components/landing/FeaturesAndPreview';
import { PricingAndFaq } from '../components/landing/PricingAndFaq';
import { FooterAndStickyCta } from '../components/landing/FooterAndStickyCta';

interface HabbiesLandingPageProps {
  onOpenWebApp: () => void;
}

export const HabbiesLandingPage: React.FC<HabbiesLandingPageProps> = ({
  onOpenWebApp,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const growthRef = useRef<HTMLElement>(null);
  const pricingRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  const [showStickyCta, setShowStickyCta] = useState(false);

  useEffect(() => {
    const checkVisibility = () => {
      const targets = [heroRef.current, growthRef.current, pricingRef.current, footerRef.current].filter(
        (el): el is HTMLElement => Boolean(el)
      );
      const vh = window.innerHeight;
      const anyExcludedVisible = targets.some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top < vh && rect.bottom > 0;
      });
      setShowStickyCta(!anyExcludedVisible && window.scrollY > 360);
    };

    checkVisibility();
    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };
  }, []);

  return (
    <div className="min-h-screen bg-cream text-cocoa">
      <Navbar onOpenWebApp={onOpenWebApp} />
      <main>
        <HeroSection onOpenWebApp={onOpenWebApp} heroRef={heroRef} />
        <MarqueeRibbon />
        <EvolutionShowcase sectionRef={growthRef} />
        <InteractiveMiniDemo onOpenWebApp={onOpenWebApp} />
        <FeaturesAndPreview onOpenWebApp={onOpenWebApp} />
        <PricingAndFaq onOpenWebApp={onOpenWebApp} pricingRef={pricingRef} />
      </main>
      <FooterAndStickyCta
        onOpenWebApp={onOpenWebApp}
        footerRef={footerRef}
        showStickyCta={showStickyCta}
      />
    </div>
  );
};
