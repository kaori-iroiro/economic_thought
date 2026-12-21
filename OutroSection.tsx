import { ArrowUp } from 'lucide-react';
import { NetworkCanvas } from '../ParticleBackground';

interface OutroSectionProps {
  onBackToTop: () => void;
}

export function OutroSection({ onBackToTop }: OutroSectionProps) {
  return (
    <section
      id="part-07"
      aria-label="结束页面：感谢观看"
      className="relative flex min-h-[85vh] flex-col items-center justify-between overflow-hidden bg-[#090A0B] px-6 pb-12 pt-24"
    >
      <div className="absolute inset-0">
        <NetworkCanvas mode="outro" />
      </div>

      <div className="relative z-10 font-mono text-xs tracking-widest text-[#8E969A]">
        ARCHIVE SEQUENCE COMPLETE · 1776 — 1890
      </div>

      <div className="relative z-10 my-auto text-center">
        <h2 className="font-display text-5xl font-extrabold tracking-wider text-[#F2F4F3] sm:text-7xl">
          THANK YOU
        </h2>
        <p className="mt-4 font-serif text-2xl tracking-widest text-[#C8F904] sm:text-3xl">
          感谢观看
        </p>

        <div className="mt-10">
          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex cursor-pointer items-center gap-2 border border-white/20 bg-[#111315] px-5 py-2.5 font-mono text-xs text-[#F2F4F3] transition-colors hover:border-[#C8F904] hover:text-[#C8F904]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            返回档案开篇
          </button>
        </div>
      </div>

      <footer className="relative z-10 border-t border-white/12 pt-5 text-center font-mono text-xs text-[#8E969A]">
        <div className="tracking-wider text-[#F2F4F3]">
          GROUP 08 | ECONOMIC THOUGHT HISTORY
        </div>
        <div className="mt-1.5 text-[#A3ACAF]">
          第8组 邱思颖 朱晓澜 戴曦 高雯婷 都怡宁
        </div>
      </footer>
    </section>
  );
}
