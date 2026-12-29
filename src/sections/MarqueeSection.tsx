import { useEffect, useRef, useState } from 'react';

interface MarqueeTile {
  src: string;
  label: string;
  sublabel: string;
  fit: 'cover' | 'chart';
}

const ROW_1_TILES: MarqueeTile[] = [
  { src: '/projects/resolvex.jpg', label: 'ResolveX', sublabel: 'Multi-Tenant SaaS', fit: 'cover' },
  { src: '/projects/placeai.jpg', label: 'PlaceAI', sublabel: 'AI Placement Prep', fit: 'cover' },
  { src: '/projects/fraud-agent.jpg', label: 'Fraud Agent', sublabel: 'PyTorch + LangGraph', fit: 'cover' },
  { src: '/projects/echolab.jpg', label: 'EchoLab', sublabel: 'Acoustic Anomaly ML', fit: 'cover' },
  { src: '/projects/job-scheduler.jpg', label: 'Job Scheduler', sublabel: 'Java 21 + PG 16', fit: 'cover' },
  { src: '/projects/sign-ready.jpg', label: 'Sign Ready', sublabel: 'Offline ISL Coach', fit: 'cover' },
  { src: '/projects/briefready.jpg', label: 'BriefReady', sublabel: 'AI Spec Engineering', fit: 'cover' },
];

const ROW_2_TILES: MarqueeTile[] = [
  {
    src: '/projects/echolab/baseline_compare.png',
    label: 'EchoLab • GitHub',
    sublabel: 'vs. 4 Prior Works',
    fit: 'chart',
  },
  {
    src: '/projects/echolab/pca_lab.png',
    label: 'EchoLab • GitHub',
    sublabel: 'PCA Scree & Map',
    fit: 'chart',
  },
  {
    src: '/projects/echolab/roc.png',
    label: 'EchoLab • GitHub',
    sublabel: 'ROC Curve',
    fit: 'chart',
  },
  {
    src: '/projects/echolab/scores.png',
    label: 'EchoLab • GitHub',
    sublabel: 'Anomaly Scores',
    fit: 'chart',
  },
  {
    src: '/projects/echolab/cv_curves.png',
    label: 'EchoLab • GitHub',
    sublabel: '5-Fold CV Curves',
    fit: 'chart',
  },
  {
    src: '/projects/echolab/confusion.png',
    label: 'EchoLab • GitHub',
    sublabel: 'Confusion Matrix',
    fit: 'chart',
  },
];

const TRIPLED_ROW_1 = [...ROW_1_TILES, ...ROW_1_TILES, ...ROW_1_TILES];
const TRIPLED_ROW_2 = [...ROW_2_TILES, ...ROW_2_TILES, ...ROW_2_TILES];

function TileCard({ tile }: { tile: MarqueeTile }) {
  return (
    <div
      className={`relative w-[340px] sm:w-[400px] h-[220px] sm:h-[250px] shrink-0 rounded-2xl overflow-hidden border border-[#D7E2EA]/15 ${
        tile.fit === 'chart' ? 'bg-white p-2' : 'bg-[#121212]'
      }`}
    >
      <img
        src={tile.src}
        alt={`${tile.label} — ${tile.sublabel}`}
        loading="lazy"
        draggable={false}
        className={`w-full h-full select-none ${
          tile.fit === 'chart' ? 'object-contain rounded-xl' : 'object-cover'
        }`}
      />
      <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-[#0C0C0C]/85 backdrop-blur-md border border-[#D7E2EA]/20 px-3 py-1 pointer-events-none">
        <span className="text-[#D7E2EA] text-[11px] font-semibold uppercase tracking-wider">
          {tile.label}
        </span>
        <span className="text-[#D7E2EA]/40 text-[10px]">•</span>
        <span className="text-[#BBCCD7] text-[10px] uppercase tracking-wider">
          {tile.sublabel}
        </span>
      </div>
    </div>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateOffset = () => {
      const section = sectionRef.current;
      if (!section) return;
      const sectionTop = section.offsetTop;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.25;
      setOffset(nextOffset);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOffset);
    };

    updateOffset();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Project showcase visuals and GitHub ML evaluation charts"
      className="w-full bg-[#0C0C0C] pt-16 sm:pt-24 md:pt-28 pb-10 sm:pb-14 overflow-hidden"
    >
      <div className="flex flex-col gap-3 sm:gap-4">
        {/* Row 1: moves RIGHT on scroll — photorealistic project renders */}
        <div className="flex justify-center overflow-visible">
          <div
            className="flex gap-3 sm:gap-4 shrink-0"
            style={{
              transform: `translateX(${offset - 200}px)`,
              willChange: 'transform',
            }}
          >
            {TRIPLED_ROW_1.map((tile, idx) => (
              <TileCard key={`row1-${idx}`} tile={tile} />
            ))}
          </div>
        </div>

        {/* Row 2: moves LEFT on scroll — real ML figures from GitHub */}
        <div className="flex justify-center overflow-visible">
          <div
            className="flex gap-3 sm:gap-4 shrink-0"
            style={{
              transform: `translateX(${-(offset - 200)}px)`,
              willChange: 'transform',
            }}
          >
            {TRIPLED_ROW_2.map((tile, idx) => (
              <TileCard key={`row2-${idx}`} tile={tile} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
