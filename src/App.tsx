import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { AboutSection } from './sections/AboutSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ServicesSection } from './sections/ServicesSection';
import { ContactSection } from './sections/ContactSection';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <main
        className="w-full min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
        style={{ overflowX: 'clip' }}
      >
        <HeroSection onContactClick={() => setContactOpen(true)} />
        <MarqueeSection />
        <AboutSection onContactClick={() => setContactOpen(true)} />
        <ExperienceSection />
        <ProjectsSection />
        <ServicesSection />
        <ContactSection onContactClick={() => setContactOpen(true)} />
      </main>
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </MotionConfig>
  );
}
