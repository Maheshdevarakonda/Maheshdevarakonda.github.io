import { Award, Trophy, Users } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { ACHIEVEMENTS, CERTIFICATIONS, EXPERIENCE, HACKATHON_TEAM } from '../data/profile';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-[5] w-full bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-32 md:pb-40"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={36}>
          <h2
            className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center mb-14 sm:mb-20"
            style={{ fontSize: 'clamp(2.8rem, 11vw, 148px)' }}
          >
            Experience
          </h2>
        </FadeIn>

        {/* Experience Timeline */}
        <div className="mb-16 sm:mb-24">
          {EXPERIENCE.map((item, index) => (
            <FadeIn
              key={item.number}
              delay={index * 0.1}
              y={24}
              className="flex flex-col md:flex-row gap-5 md:gap-12 py-8 sm:py-10 md:py-12"
              style={{
                borderTop: '1px solid rgba(12, 12, 12, 0.15)',
                borderBottom:
                  index === EXPERIENCE.length - 1
                    ? '1px solid rgba(12, 12, 12, 0.15)'
                    : undefined,
              }}
            >
              <span
                className="font-black leading-none text-[#0C0C0C] shrink-0 tabular-nums md:w-[170px]"
                style={{ fontSize: 'clamp(2.8rem, 8vw, 110px)' }}
              >
                {item.number}
              </span>

              <div className="flex flex-col gap-3 flex-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-semibold uppercase text-[#0C0C0C] text-lg sm:text-2xl tracking-wide leading-tight">
                      {item.role}
                    </h3>
                    <p className="text-[#0C0C0C]/70 text-sm sm:text-base font-medium mt-0.5">
                      {item.organization}
                    </p>
                  </div>
                  <span className="rounded-full border border-[#0C0C0C]/20 px-3.5 py-1 text-xs uppercase tracking-widest text-[#0C0C0C]/75 font-medium w-fit shrink-0">
                    {item.duration}
                  </span>
                </div>

                <ul className="list-disc pl-5 space-y-2 text-[#0C0C0C]/75 font-light text-sm sm:text-base leading-relaxed mt-1">
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Achievements */}
        <FadeIn delay={0.05} y={24} className="mb-14 sm:mb-16">
          <div className="flex items-center gap-2.5 text-[#0C0C0C]/65 uppercase tracking-widest text-xs font-semibold mb-6">
            <Trophy className="w-4 h-4" />
            Achievements
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.metric}
                className="rounded-3xl border border-[#0C0C0C]/15 p-5 sm:p-6 flex flex-col gap-2 bg-[#0C0C0C]/[0.02]"
              >
                <span className="font-black text-[#0C0C0C] text-3xl sm:text-4xl leading-none tabular-nums">
                  {ach.metric}
                </span>
                <p className="text-[#0C0C0C]/70 text-xs sm:text-sm leading-relaxed font-normal">
                  {ach.label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Certifications & Hackathon Team */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <FadeIn delay={0.1} y={20}>
            <div className="h-full rounded-3xl border border-[#0C0C0C]/15 p-6 sm:p-7 flex flex-col gap-4">
              <div className="flex items-center gap-2.5 text-[#0C0C0C]/65 uppercase tracking-widest text-xs font-semibold">
                <Award className="w-4 h-4" />
                Certifications
              </div>
              <ul className="space-y-3 list-none">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex flex-col gap-0.5 pb-3 border-b border-[#0C0C0C]/10 last:border-b-0 last:pb-0"
                  >
                    <span className="text-[#0C0C0C] font-medium text-sm sm:text-base">
                      {cert.title}
                    </span>
                    <span className="text-[#0C0C0C]/60 text-xs uppercase tracking-widest">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} y={20}>
            <div className="h-full rounded-3xl border border-[#0C0C0C]/15 p-6 sm:p-7 flex flex-col gap-4">
              <div className="flex items-center gap-2.5 text-[#0C0C0C]/65 uppercase tracking-widest text-xs font-semibold">
                <Users className="w-4 h-4" />
                Team &amp; Hackathon
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[#0C0C0C] font-semibold uppercase tracking-wide text-lg sm:text-xl">
                  Team {HACKATHON_TEAM.teamName}
                </span>
                <span className="text-[#0C0C0C]/80 font-medium text-sm sm:text-base">
                  Project: {HACKATHON_TEAM.project}
                </span>
                <p className="text-[#0C0C0C]/60 text-xs sm:text-sm leading-relaxed mt-1">
                  {HACKATHON_TEAM.note}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
