import { Car, Cpu, FolderKanban } from 'lucide-react';

interface ProjectFallbackVisualProps {
  kind: 'car-rental' | 'cpu-ml' | 'student-rms';
}

export function ProjectFallbackVisual({ kind }: ProjectFallbackVisualProps) {
  if (kind === 'car-rental') {
    return (
      <div className="relative w-full h-full min-h-[260px] sm:min-h-[360px] lg:min-h-[500px] bg-[#080808] flex items-center justify-center p-8 overflow-hidden select-none">
        {/* Ambient radial rim glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 35%, rgba(187, 204, 215, 0.14) 0%, rgba(12, 12, 12, 0) 65%)',
          }}
        />
        {/* Sleek dark-glass optimization panel */}
        <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#D7E2EA]/20 bg-[#111316]/90 backdrop-blur-md p-6 shadow-2xl flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl border border-[#D7E2EA]/20 bg-[#0C0C0C] flex items-center justify-center text-[#BBCCD7]">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[#D7E2EA] text-sm font-semibold tracking-wide">
                  Greedy Selector
                </p>
                <p className="text-[#D7E2EA]/50 text-[11px] uppercase tracking-widest">
                  Price • Availability Match
                </p>
              </div>
            </div>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] uppercase tracking-widest text-emerald-300">
              Optimal
            </span>
          </div>

          <div className="space-y-3">
            {[
              { label: 'Option A • Sedan', width: '92%', tag: 'Best Value', active: true },
              { label: 'Option B • Compact', width: '74%', tag: 'Available', active: false },
              { label: 'Option C • SUV', width: '58%', tag: 'Available', active: false },
            ].map((row) => (
              <div
                key={row.label}
                className={`rounded-2xl border p-3.5 flex flex-col gap-2 ${
                  row.active
                    ? 'border-[#BBCCD7]/40 bg-[#BBCCD7]/10'
                    : 'border-[#D7E2EA]/10 bg-[#0C0C0C]/70'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#D7E2EA] font-medium">{row.label}</span>
                  <span className="text-[#D7E2EA]/60 uppercase tracking-wider text-[10px]">
                    {row.tag}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#D7E2EA]/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      row.active ? 'bg-[#BBCCD7]' : 'bg-[#D7E2EA]/35'
                    }`}
                    style={{ width: row.width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'cpu-ml') {
    return (
      <div className="relative w-full h-full min-h-[260px] sm:min-h-[360px] lg:min-h-[500px] bg-[#080808] flex items-center justify-center p-8 overflow-hidden select-none">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 40%, rgba(140, 185, 220, 0.16) 0%, rgba(12, 12, 12, 0) 65%)',
          }}
        />
        <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#D7E2EA]/20 bg-[#111316]/90 backdrop-blur-md p-6 shadow-2xl flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl border border-[#D7E2EA]/20 bg-[#0C0C0C] flex items-center justify-center text-[#BBCCD7]">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[#D7E2EA] text-sm font-semibold tracking-wide">
                  PRP Linear Regression
                </p>
                <p className="text-[#D7E2EA]/50 text-[11px] uppercase tracking-widest">
                  UCI Hardware • 209 Systems
                </p>
              </div>
            </div>
          </div>

          {/* Crisp SVG Regression Plot */}
          <div className="rounded-2xl border border-[#D7E2EA]/10 bg-[#0C0C0C] p-4">
            <svg viewBox="0 0 320 150" className="w-full h-auto" aria-hidden="true">
              {[30, 65, 100, 135].map((y) => (
                <line
                  key={y}
                  x1="18"
                  y1={y}
                  x2="305"
                  y2={y}
                  stroke="rgba(215,226,234,0.08)"
                  strokeWidth="1"
                />
              ))}
              {/* Regression line */}
              <line
                x1="24"
                y1="128"
                x2="298"
                y2="20"
                stroke="#BBCCD7"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Scatter points */}
              {[
                [38, 124], [54, 110], [72, 118], [92, 99], [116, 86],
                [134, 93], [156, 74], [178, 69], [202, 58], [220, 48],
                [245, 44], [268, 30], [286, 26], [190, 80], [108, 105],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r="3.8"
                  fill="rgba(187, 204, 215, 0.72)"
                />
              ))}
            </svg>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['MYCT', 'MMIN', 'MMAX', 'CACH', 'CHMIN', 'CHMAX'].map((f) => (
              <span
                key={f}
                className="rounded-lg border border-[#D7E2EA]/15 bg-[#0C0C0C] px-2.5 py-1 text-[10px] tracking-widest text-[#D7E2EA]/75 uppercase"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[260px] sm:min-h-[360px] lg:min-h-[500px] bg-[#080808] flex items-center justify-center p-8 overflow-hidden select-none">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(160, 150, 220, 0.14) 0%, rgba(12, 12, 12, 0) 65%)',
        }}
      />
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#D7E2EA]/20 bg-[#111316]/90 backdrop-blur-md p-6 shadow-2xl flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl border border-[#D7E2EA]/20 bg-[#0C0C0C] flex items-center justify-center text-[#BBCCD7]">
            <FolderKanban className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[#D7E2EA] text-sm font-semibold tracking-wide">
              Structured C Archive
            </p>
            <p className="text-[#D7E2EA]/50 text-[11px] uppercase tracking-widest">
              Student Resource Records
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {['01 • Records', '02 • Lookup', '03 • Updates', '04 • Storage'].map((slot) => (
            <div
              key={slot}
              className="rounded-2xl border border-[#D7E2EA]/15 bg-[#0C0C0C] p-4 flex flex-col gap-2"
            >
              <span className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/75 font-medium">
                {slot}
              </span>
              <div className="space-y-1.5">
                <div className="h-1.5 w-3/4 rounded-full bg-[#D7E2EA]/20" />
                <div className="h-1.5 w-1/2 rounded-full bg-[#D7E2EA]/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
