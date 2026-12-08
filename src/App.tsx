import { AboutSection } from './components/AboutSection';
import { ComplementarySection } from './components/ComplementarySection';
import { DecemberNoveltiesSection } from './components/DecemberNoveltiesSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { OccasionsSection } from './components/OccasionsSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { WhatsAppBubble } from './components/WhatsAppBubble';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#fcf8f2] text-[#2b1a14] font-body antialiased selection:bg-[#e6a100]/30 selection:text-[#2b1a14]">
      <main>
        <HeroSection />
        <AboutSection />
        <SpecialtiesSection />
        <DecemberNoveltiesSection />
        <ComplementarySection />
        <OccasionsSection />
        <FinalCtaSection />
        <LocationSection />
      </main>
      <FooterSection />
      <WhatsAppBubble />
    </div>
  );
}
