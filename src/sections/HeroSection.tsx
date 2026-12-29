import { useState } from 'react';
import { Github, Linkedin, MapPin } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { Mahesh3DActor } from '../components/Mahesh3DActor';
import { ContactButton } from '../components/ContactButton';
import { PROFILE } from '../data/profile';

interface HeroSectionProps {
  onContactClick: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function HeroSection({ onContactClick }: HeroSectionProps) {
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <section
      className="relative h-screen min-h-[640px] w-full flex flex-col bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Navbar */}
      <FadeIn as="nav" delay={0} y={-20} className="relative z-20 px-6 md:px-10 pt-6 md:pt-8">
        <ul className="flex items-center justify-between gap-3 w-full list-none">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              {link.label === 'Contact' ? (
                <button
                  type="button"
                  onClick={onContactClick}
                  onMouseEnter={() => setCtaHovered(true)}
                  onMouseLeave={() => setCtaHovered(false)}
                  className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.35rem] transition-opacity duration-200 hover:opacity-70 bg-transparent border-0 cursor-pointer"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  href={link.href}
                  className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.35rem] transition-opacity duration-200 hover:opacity-70"
                >
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </FadeIn>

      {/* Massive Hero Heading */}
      <div className="relative z-0 w-full overflow-hidden px-3 sm:px-6 md:px-8 pointer-events-none">
        <FadeIn as="div" delay={0.15} y={40} className="w-full">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[10.8vw] sm:text-[11.2vw] md:text-[11.5vw] lg:text-[12vw] mt-6 sm:mt-4 md:-mt-2 select-none">
            Hi, I’m Mahesh
          </h1>
        </FadeIn>
      </div>

      {/* Real-Time Interactive WebGL 3D Character (transparent, zero box/border, eyes & emotions react!) */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 z-10 w-[340px] sm:w-[460px] md:w-[540px] lg:w-[620px] h-[62vh] sm:h-[72vh] md:h-[78vh] max-h-[700px]">
        <Mahesh3DActor ctaHovered={ctaHovered} />
        {/* Soft lower dissolve into #0C0C0C */}
        <div
          className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,12,12,0) 0%, rgba(12,12,12,0.85) 75%, #0C0C0C 100%)',
          }}
        />
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 mt-auto flex items-end justify-between px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 gap-4 pointer-events-none">
        <FadeIn delay={0.35} y={20} className="flex flex-col gap-2 pointer-events-auto">
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[240px] md:max-w-[300px]"
            style={{ fontSize: 'clamp(0.75rem, 1.25vw, 1.25rem)' }}
          >
            {PROFILE.heroSummary}
          </p>
          <div className="hidden sm:flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-widest text-[#D7E2EA]/65">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Anantapur, AP, India
            </span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 hover:text-[#D7E2EA] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 hover:text-[#D7E2EA] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.48} y={20} className="shrink-0 pointer-events-auto">
          <ContactButton
            onClick={onContactClick}
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
          />
        </FadeIn>
      </div>
    </section>
  );
}
