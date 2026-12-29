import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { ProjectFallbackVisual } from '../components/ProjectFallbackVisual';
import { ALL_PROJECTS, type PortfolioProject } from '../data/profile';

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
}

function ProjectCard({ project, index, totalCards, progress }: ProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.018;
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="min-h-[82vh] sticky top-16 md:top-20 flex items-start justify-center w-full pb-12">
      <motion.article
        style={{
          scale,
          top: `${Math.min(index * 14, 112)}px`,
          transformOrigin: 'top center',
        }}
        className="relative w-full max-w-6xl rounded-[32px] sm:rounded-[44px] md:rounded-[52px] border-2 border-[#D7E2EA]/85 bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-5 sm:gap-6 shadow-[0_-20px_60px_rgba(0,0,0,0.65)]"
      >
        {/* Top Row: Number, Category, Name & Links */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-1 sm:px-2">
          <div className="flex items-start sm:items-center gap-4 sm:gap-6">
            <span
              className="font-black leading-none text-[#D7E2EA] tabular-nums shrink-0"
              style={{ fontSize: 'clamp(2.5rem, 6.5vw, 84px)' }}
            >
              {project.number}
            </span>

            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-[11px] sm:text-xs font-light">
                  {project.category}
                </span>
                <span className="text-[#D7E2EA]/35">•</span>
                <span className="text-[#BBCCD7] uppercase tracking-widest text-[11px] sm:text-xs font-medium">
                  {project.language}
                </span>
              </div>
              <h3
                className="text-[#D7E2EA] font-semibold uppercase leading-tight tracking-wide"
                style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/60 text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-2.5 text-xs sm:text-sm hover:bg-[#D7E2EA]/10 transition-colors duration-200"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-2.5 text-xs sm:text-sm hover:bg-[#D7E2EA]/10 transition-colors duration-200"
            >
              <Github className="w-4 h-4 shrink-0" />
              <span>View GitHub</span>
            </a>
          </div>
        </div>

        {/* Bottom 2-Column Layout: Details (45%) + Visual (55%) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-4 sm:gap-5 items-stretch">
          {/* Left Column: Summary, Highlights, Stats, Stack */}
          <div className="rounded-[26px] sm:rounded-[32px] border border-[#D7E2EA]/15 bg-[#121212] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3.5">
              <p className="text-[#D7E2EA]/85 font-light text-xs sm:text-sm leading-relaxed">
                {project.summary}
              </p>

              <ul className="space-y-2 list-none text-[#D7E2EA]/75 text-xs sm:text-[13px] leading-relaxed">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#BBCCD7] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 pt-3 border-t border-[#D7E2EA]/15">
              <div className="grid grid-cols-3 gap-2">
                {project.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#D7E2EA]/10 bg-[#0C0C0C] px-2.5 py-2"
                  >
                    <p className="text-[#D7E2EA] font-bold text-xs sm:text-sm leading-tight tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-[#D7E2EA]/55 text-[9px] sm:text-[10px] uppercase tracking-wider mt-0.5 line-clamp-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#D7E2EA]/20 bg-[#0C0C0C] px-2.5 py-1 text-[10px] sm:text-[11px] uppercase tracking-wider text-[#D7E2EA]/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Realistic 16:9 Showcase Visual */}
          <div className="rounded-[26px] sm:rounded-[32px] border border-[#D7E2EA]/15 bg-[#080808] overflow-hidden min-h-[240px] sm:min-h-[320px] lg:min-h-[380px]">
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.name} showcase visual`}
                loading="lazy"
                draggable={false}
                className="w-full h-full object-cover select-none"
              />
            ) : project.visualKind ? (
              <ProjectFallbackVisual kind={project.visualKind} />
            ) : null}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36 md:pb-40"
      style={{ overflowX: 'clip' }}
    >
      <FadeIn delay={0} y={36}>
        <p className="text-[#D7E2EA]/55 uppercase tracking-widest text-xs font-medium text-center mb-2">
          All {ALL_PROJECTS.length} Projects • Verified from GitHub
        </p>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-12 sm:mb-16 md:mb-20"
          style={{ fontSize: 'clamp(3rem, 11vw, 148px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative flex flex-col items-center w-full">
        {ALL_PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={ALL_PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
