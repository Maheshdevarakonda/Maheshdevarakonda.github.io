import { FadeIn } from '../components/FadeIn';
import { SKILL_CATEGORIES } from '../data/profile';

export function ServicesSection() {
  return (
    <section
      id="skills"
      className="relative z-10 w-full bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36 md:pb-40"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={36}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-14 sm:mb-20"
            style={{ fontSize: 'clamp(3rem, 11vw, 148px)' }}
          >
            Skills
          </h2>
        </FadeIn>

        {/* All 7 Complete Skill Categories */}
        <div>
          {SKILL_CATEGORIES.map((group, index) => (
            <FadeIn
              key={group.number}
              delay={index * 0.05}
              y={24}
              className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 py-7 sm:py-9"
              style={{
                borderTop: '1px solid rgba(215, 226, 234, 0.16)',
                borderBottom:
                  index === SKILL_CATEGORIES.length - 1
                    ? '1px solid rgba(215, 226, 234, 0.16)'
                    : undefined,
              }}
            >
              <div className="flex items-baseline gap-4 md:w-[290px] shrink-0">
                <span className="font-black text-[#D7E2EA]/30 text-2xl sm:text-3xl tabular-nums">
                  {group.number}
                </span>
                <h3 className="font-semibold uppercase text-[#D7E2EA] text-base sm:text-lg tracking-wide leading-tight">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 flex-1">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#D7E2EA]/20 bg-[#121212] px-3.5 py-1.5 text-xs sm:text-sm text-[#D7E2EA]/90 font-normal"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
