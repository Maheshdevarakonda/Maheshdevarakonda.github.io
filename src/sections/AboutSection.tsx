import { GraduationCap, MapPin } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { AnimatedText } from '../components/AnimatedText';
import { ContactButton } from '../components/ContactButton';
import { EDUCATION, PROFILE } from '../data/profile';

interface AboutSectionProps {
  onContactClick: () => void;
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative w-full flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-28 md:py-32"
      style={{ overflowX: 'clip' }}
    >
      <div className="max-w-5xl w-full flex flex-col items-center gap-12 sm:gap-16">
        <FadeIn delay={0} y={36}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 11vw, 148px)' }}
          >
            About me
          </h2>
        </FadeIn>

        <AnimatedText
          text={PROFILE.aboutBio}
          className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[760px]"
          style={{ fontSize: 'clamp(1.05rem, 1.8vw, 1.4rem)' }}
        />

        {/* Education Card */}
        <FadeIn delay={0.1} y={24} className="w-full">
          <div className="w-full rounded-[32px] sm:rounded-[40px] border border-[#D7E2EA]/20 bg-[#121212] p-6 sm:p-8 md:p-10 flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-2 text-[#D7E2EA]/60 uppercase tracking-widest text-xs font-medium">
                  <GraduationCap className="w-4 h-4" />
                  Education
                </span>
                <h3 className="text-[#D7E2EA] font-semibold uppercase tracking-wide text-xl sm:text-2xl md:text-3xl">
                  {EDUCATION.university}
                </h3>
                <p className="text-[#D7E2EA]/85 font-normal text-sm sm:text-base">
                  {EDUCATION.degree} — {EDUCATION.branch}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[#D7E2EA]/60 text-xs sm:text-sm mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {EDUCATION.location}
                </span>
              </div>

              <div className="flex flex-row md:flex-col md:items-end gap-4 md:gap-1.5 shrink-0">
                <span className="rounded-full border border-[#D7E2EA]/25 px-4 py-1.5 text-xs uppercase tracking-widest text-[#D7E2EA] font-medium">
                  CGPA {EDUCATION.cgpa}
                </span>
                <span className="text-[#D7E2EA]/65 text-xs sm:text-sm uppercase tracking-wider self-center md:self-auto">
                  {EDUCATION.duration}
                </span>
              </div>
            </div>

            <div className="pt-5 border-t border-[#D7E2EA]/15 flex flex-col gap-3">
              <p className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs font-medium">
                Relevant Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {EDUCATION.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3.5 py-1.5 text-xs text-[#D7E2EA]/85 tracking-wide"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Career Interests */}
        <FadeIn delay={0.15} y={20} className="w-full flex flex-col items-center gap-4">
          <p className="text-[#D7E2EA]/55 uppercase tracking-widest text-xs font-medium">
            Target Roles &amp; Focus Areas
          </p>
          <div className="flex flex-wrap justify-center gap-2 max-w-3xl">
            {PROFILE.careerInterests.map((role) => (
              <span
                key={role}
                className="rounded-full border border-[#D7E2EA]/20 px-4 py-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/80"
              >
                {role}
              </span>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.2} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
}
