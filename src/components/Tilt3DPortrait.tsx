import { useEffect, useRef, useState } from 'react';

interface Tilt3DPortraitProps {
  src: string;
  alt: string;
}

export function Tilt3DPortrait({ src, alt }: Tilt3DPortraitProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      const node = cardRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const maxDist = Math.max(rect.width, rect.height) * 1.4;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      if (Math.abs(dx) < maxDist && Math.abs(dy) < maxDist) {
        const nx = Math.max(-1, Math.min(1, dx / (rect.width * 0.85)));
        const ny = Math.max(-1, Math.min(1, dy / (rect.height * 0.85)));
        setTilt({
          rx: -ny * 10,
          ry: nx * 12,
          gx: 50 + nx * 35,
          gy: 50 + ny * 35,
          active: true,
        });
      } else {
        setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
      }
    };

    const handleLeave = () => {
      setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative mx-auto w-[250px] sm:w-[295px] md:w-[330px] aspect-[4/4.35]"
      style={{ perspective: '1100px' }}
    >
      {/* Ambient cool-silver rim halo behind card */}
      <div
        className="absolute -inset-6 rounded-[48px] pointer-events-none blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(187,204,215,0.42) 0%, rgba(118,33,176,0.16) 48%, rgba(12,12,12,0) 75%)',
          transform: `translate3d(${tilt.ry * 0.8}px, ${-tilt.rx * 0.8}px, 0)`,
          transition: tilt.active ? 'transform 0.2s ease-out' : 'transform 0.6s ease-out',
        }}
      />

      {/* 3D Tilting Frame */}
      <div
        className="relative w-full h-full"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
          transition: tilt.active
            ? 'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform',
        }}
      >
        {/* Main Photo Container */}
        <div className="relative w-full h-full rounded-[32px] sm:rounded-[38px] overflow-hidden border border-[#D7E2EA]/30 bg-[#121212] shadow-[0_30px_70px_rgba(0,0,0,0.7)]">
          <img
            src={src}
            alt={alt}
            draggable={false}
            className="w-full h-full object-cover object-[50%_14%] select-none scale-[1.02]"
            style={{
              filter: 'contrast(1.04) brightness(0.98)',
            }}
          />

          {/* Subtle cool dark editorial color-grade overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(12,12,12,0.18) 0%, rgba(100,105,115,0.08) 38%, rgba(12,12,12,0.32) 72%, rgba(12,12,12,0.92) 100%)',
            }}
          />

          {/* Dynamic 3D Specular Sheen following cursor */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(215,226,234,0.22) 0%, rgba(215,226,234,0) 52%)`,
              mixBlendMode: 'screen',
              transition: tilt.active ? 'opacity 0.2s' : 'opacity 0.5s',
              opacity: tilt.active ? 1 : 0.35,
            }}
          />

          {/* Bottom identity strip inside photo */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-[#D7E2EA]">
            <div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider leading-tight">
                Mahesh Kumar D.
              </p>
              <p className="text-[10px] uppercase tracking-widest text-[#BBCCD7]/85 mt-0.5">
                B.Tech CSE • SRM-AP
              </p>
            </div>
            <span className="rounded-full border border-[#D7E2EA]/30 bg-[#0C0C0C]/75 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase tracking-widest font-medium">
              2028
            </span>
          </div>
        </div>

        {/* Floating Z-Depth Badges (true layered 3D parallax) */}
        <div
          className="hidden sm:flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 bg-[#0C0C0C]/85 backdrop-blur-md px-3.5 py-1.5 text-[11px] uppercase tracking-wider text-[#D7E2EA] font-medium shadow-xl absolute -top-3 -right-8 pointer-events-none"
          style={{ transform: 'translateZ(42px)' }}
        >
          <span className="font-black text-[#BBCCD7] tabular-nums">8.1</span>
          <span className="text-[#D7E2EA]/65">CGPA</span>
        </div>

        <div
          className="hidden sm:flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 bg-[#0C0C0C]/85 backdrop-blur-md px-3.5 py-1.5 text-[11px] uppercase tracking-wider text-[#D7E2EA] font-medium shadow-xl absolute top-1/2 -left-12 pointer-events-none"
          style={{ transform: 'translateZ(36px)' }}
        >
          <span className="font-black text-[#BBCCD7] tabular-nums">150+</span>
          <span className="text-[#D7E2EA]/65">LeetCode</span>
        </div>

        <div
          className="hidden sm:flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 bg-[#0C0C0C]/85 backdrop-blur-md px-3.5 py-1.5 text-[11px] uppercase tracking-wider text-[#D7E2EA] font-medium shadow-xl absolute bottom-12 -right-10 pointer-events-none"
          style={{ transform: 'translateZ(30px)' }}
        >
          <span className="font-black text-[#BBCCD7] tabular-nums">10</span>
          <span className="text-[#D7E2EA]/65">Repos</span>
        </div>
      </div>
    </div>
  );
}
