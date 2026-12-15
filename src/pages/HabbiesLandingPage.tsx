import React from 'react';
import { TopDockBar } from '../components/landing/TopDockBar';
import { PlayfulBentoHero } from '../components/landing/PlayfulBentoHero';
import { CharacterArcadeSection } from '../components/landing/CharacterArcadeSection';
import { DualWorkspaceShowcase } from '../components/landing/DualWorkspaceShowcase';
import { BentoFeatureWall } from '../components/landing/BentoFeatureWall';
import { TicketPricingAndFaq } from '../components/landing/TicketPricingAndFaq';
import { GraphicInkFooter } from '../components/landing/GraphicInkFooter';

interface HabbiesLandingPageProps {
  onOpenWebApp: () => void;
}

export const HabbiesLandingPage: React.FC<HabbiesLandingPageProps> = ({
  onOpenWebApp,
}) => {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <TopDockBar onOpenWebApp={onOpenWebApp} />
      <main>
        <PlayfulBentoHero onOpenWebApp={onOpenWebApp} />
        <CharacterArcadeSection />
        <DualWorkspaceShowcase onOpenWebApp={onOpenWebApp} />
        <BentoFeatureWall onOpenWebApp={onOpenWebApp} />
        <TicketPricingAndFaq onOpenWebApp={onOpenWebApp} />
      </main>
      <GraphicInkFooter onOpenWebApp={onOpenWebApp} />
    </div>
  );
};
