import { useEffect, useState } from 'react';
import { NetworkCanvas } from '../ParticleBackground';

interface IntroSectionProps {
  initialized: boolean;
  onInitialize: () => void;
}

const ARCHIVE_FRAGMENTS = [
  { label: '1776 · WEALTH OF NATIONS', x: 'left-[6%] top-[18%]' },
  { label: '1817 · COMPARATIVE ADVANTAGE', x: 'right-[7%] top-[22%]' },
  { label: 'MU = ∂U / ∂Q', x: 'left-[8%] bottom-[24%]' },
  { label: '1871–1874 · MARGINAL REVOLUTION', x: 'right-[8%] bottom-[22%]' },
  { label: '1890 · P* = MC = MU', x: 'left-[22%] top-[13%]' },
];

export function IntroSection({ initialized, onInitialize }: IntroSectionProps) {
  const [bootProgress, setBootProgress] = useState(initialized ? 100 : 18);

  useEffect(() => {
    if (initialized) {
      setBootProgress(100);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setBootProgress(100);
      return;
    }

    let frame = 0;
    const steps = [34, 58, 79, 94, 100];
    const timer = window.setInterval(() => {
      setBootProgress(steps[frame] ?? 100);
      frame++;
      if (frame >= steps.length) {
        window.clearInterval(timer);
      }
    }, 150);

    return () => window.clearInterval(timer);
  }, [initialized]);

  return (
    <section
      id="part-00"
      aria-label="Part 00 开场：系统启动"
      className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden border-b border-white/12 bg-[#090A0B] px-6 pb-12 pt-20"
    >
      {/* Ambient particle & axis network */}
      <div className="absolute inset-0">
        <NetworkCanvas mode="intro" />
      </div>

      {/* Subtle archival formula & year fragments */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
      >
        {ARCHIVE_FRAGMENTS.map((frag) => (
          <div
            key={frag.label}
            className={`absolute ${frag.x} font-mono text-[11px] tracking-widest text-[#F2F4F3]/25`}
          >
            {frag.label}
          </div>
        ))}
      </div>

      {/* Top archival header line */}
      <div className="relative z-10 flex w-full max-w-5xl items-center justify-between border-b border-white/10 pb-3 font-mono text-xs text-[#8E969A]">
        <span>ARCHIVE SERIES · 1776–1890</span>
        <span className="tabular-nums text-[#C8F904]">
          INDEXING {bootProgress}%
        </span>
      </div>

      {/* Center Hero Title Block */}
      <div className="relative z-10 my-auto max-w-4xl py-10 text-center">
        <p className="font-mono text-xs tracking-[0.22em] text-[#C8F904] sm:text-sm">
          FROM CLASSICAL TO NEOCLASSICAL
        </p>

        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#F2F4F3] sm:text-6xl lg:text-7xl">
          ECONOMIC THOUGHT HISTORY
        </h1>

        <p className="mt-5 font-serif text-2xl font-semibold tracking-wider text-[#E5E8E6] sm:text-3xl">
          经济思想史
        </p>

        <div className="mx-auto mt-8 h-px w-24 bg-white/25" aria-hidden="true" />

        <p className="mt-6 font-mono text-xs tracking-wider text-[#A3ACAF] sm:text-sm">
          第8组 邱思颖 朱晓澜 戴曦 高雯婷 都怡宁
        </p>

        {/* System boot progress bar */}
        <div className="mx-auto mt-8 max-w-xs">
          <div className="h-[2px] w-full bg-white/15">
            <div
              className="h-full bg-[#C8F904] transition-[width] duration-150"
              style={{ width: `${bootProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Interactive Initialization Button */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={onInitialize}
          className="cursor-pointer border border-[#C8F904]/80 bg-[#111315] px-7 py-3.5 font-mono text-sm font-semibold tracking-[0.16em] text-[#C8F904] transition-all duration-200 hover:bg-[#C8F904] hover:text-[#090A0B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F904]"
        >
          [ TAP TO INITIALIZE ]
        </button>
        <span className="font-mono text-[11px] text-[#8E969A]">
          点击按钮或按下 Enter 键启动思想档案浏览
        </span>
      </div>
    </section>
  );
}
