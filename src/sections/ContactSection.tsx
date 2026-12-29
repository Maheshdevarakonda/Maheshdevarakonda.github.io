import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { ContactButton } from '../components/ContactButton';
import { PROFILE } from '../data/profile';

interface ContactSectionProps {
  onContactClick: () => void;
}

export function ContactSection({ onContactClick }: ContactSectionProps) {
  return (
    <footer
      id="contact"
      className="relative z-20 w-full bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 pb-12"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-8 sm:gap-10">
        <FadeIn delay={0} y={32}>
          <p className="text-[#0C0C0C]/60 uppercase tracking-widest text-xs sm:text-sm mb-3">
            Open to SDE, Backend, Full-Stack &amp; AI/ML Opportunities
          </p>
          <h2
            className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 10vw, 130px)' }}
          >
            Get in touch
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} y={20}>
          <ContactButton onClick={onContactClick} label="Contact Me" />
        </FadeIn>

        <div className="w-full pt-10 mt-4 border-t border-[#0C0C0C]/15 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs sm:text-sm text-[#0C0C0C]/75">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 hover:text-[#0C0C0C] transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-2 hover:text-[#0C0C0C] transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" />
              {PROFILE.phone}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 shrink-0" />
              {PROFILE.location}
            </span>
          </div>

          <div className="flex items-center justify-center gap-5 uppercase tracking-widest text-xs font-medium">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 hover:text-[#0C0C0C] transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 hover:text-[#0C0C0C] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <p className="text-[#0C0C0C]/45 text-xs tracking-wide">
          {PROFILE.fullName} • {PROFILE.githubUsername}
        </p>
      </div>
    </footer>
  );
}
