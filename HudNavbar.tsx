import { useState } from 'react';
import { ArrowUp, Maximize2, Minimize2, ChevronDown } from 'lucide-react';

export interface ChapterItem {
  id: string;
  code: string;
  label: string;
  titleCn: string;
}

export const CHAPTERS: ChapterItem[] = [
  { id: 'part-00', code: '00', label: 'INTRO', titleCn: '系统启动' },
  { id: 'part-01', code: '01', label: 'SMITH', titleCn: '亚当·斯密' },
  { id: 'part-02', code: '02', label: 'CLASSICAL', titleCn: '古典分化' },
  { id: 'part-03', code: '03', label: 'MILL', titleCn: '约翰·穆勒' },
  { id: 'part-04', code: '04', label: 'MARGINALISM', titleCn: '边际革命' },
  { id: 'part-05', code: '05', label: 'MARSHALL', titleCn: '马歇尔' },
  { id: 'part-06', code: '06', label: 'CONCLUSION', titleCn: '思想演进' },
];

interface HudNavbarProps {
  initialized: boolean;
  activeChapterId: string;
  scrollProgress: number;
  isOutroVisible: boolean;
  onJumpTo: (sectionId: string) => void;
  onBackToTop: () => void;
}

export function HudNavbar({
  initialized,
  activeChapterId,
  scrollProgress,
  isOutroVisible,
  onJumpTo,
  onBackToTop,
}: HudNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeIndex = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const currentChapter = CHAPTERS[activeIndex] ?? CHAPTERS[0];
  const displayIndex = currentChapter.code === '00' ? '00 / 06' : `${currentChapter.code} / 06`;

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Fullscreen may be restricted inside some embedded iframes; fail gracefully
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
  };

  const handleSelectChapter = (id: string) => {
    setMobileMenuOpen(false);
    onJumpTo(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isOutroVisible
          ? 'border-b border-white/10 bg-[#090A0B]/70 opacity-75 backdrop-blur-sm hover:opacity-100'
          : 'border-b border-white/12 bg-[#090A0B]/88 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between gap-4 px-4 sm:h-14 sm:px-6">
        {/* Left: ETH & Chapter Index */}
        <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
          <button
            type="button"
            onClick={onBackToTop}
            className="cursor-pointer font-display text-sm font-bold tracking-wider text-[#F2F4F3] transition-colors hover:text-[#C8F904]"
          >
            ETH
          </button>
          <span aria-hidden="true" className="text-white/25">
            /
          </span>
          <span className="hidden font-mono text-xs text-[#8E969A] sm:inline">
            ECONOMIC THOUGHT HISTORY
          </span>
          {initialized && (
            <span className="font-mono text-xs tabular-nums text-[#C8F904]">
              {displayIndex}
            </span>
          )}
        </div>

        {/* Center: Chapter Quick Navigation (Hidden before initialization) */}
        {initialized ? (
          <>
            <nav
              aria-label="章节快速导航"
              className="hidden items-center gap-1 lg:flex xl:gap-3"
            >
              {CHAPTERS.map((ch) => {
                const isActive = ch.id === activeChapterId;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSelectChapter(ch.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative cursor-pointer whitespace-nowrap shrink-0 px-2.5 py-1.5 font-mono text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C8F904] ${
                      isActive
                        ? 'text-[#C8F904]'
                        : 'text-[#8E969A] hover:text-[#F2F4F3]'
                    }`}
                  >
                    {ch.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2 bottom-0 h-[1.5px] transition-transform duration-200 ${
                        isActive
                          ? 'scale-x-100 bg-[#C8F904]'
                          : 'scale-x-0 bg-white/40 group-hover:scale-x-100'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Mobile / Tablet Chapter Dropdown */}
            <div className="relative lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-expanded={mobileMenuOpen}
                aria-label="切换章节菜单"
                className="flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-white/15 bg-[#111315] px-3 py-1 font-mono text-xs text-[#F2F4F3]"
              >
                <span className="text-[#C8F904]">{currentChapter.label}</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#8E969A]" />
              </button>

              {mobileMenuOpen && (
                <div className="absolute left-1/2 top-full mt-2 w-48 -translate-x-1/2 border border-white/20 bg-[#111315] p-1.5 shadow-2xl">
                  {CHAPTERS.map((ch) => {
                    const isActive = ch.id === activeChapterId;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => handleSelectChapter(ch.id)}
                        className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left font-mono text-xs ${
                          isActive
                            ? 'bg-[#C8F904]/15 text-[#C8F904]'
                            : 'text-[#D0D5D5] hover:bg-white/5'
                        }`}
                      >
                        <span>{ch.label}</span>
                        <span className="text-[11px] text-[#8E969A]">{ch.titleCn}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="hidden font-mono text-xs tracking-wider text-[#8E969A] md:block">
            DIGITAL ARCHIVE · STANDBY
          </div>
        )}

        {/* Right: Progress %, Fullscreen, Back to Top */}
        <div className="flex items-center gap-2 whitespace-nowrap shrink-0 sm:gap-3">
          {initialized && (
            <span
              className="font-mono text-xs tabular-nums text-[#8E969A]"
              aria-label={`阅读进度 ${scrollProgress}%`}
            >
              {scrollProgress}%
            </span>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? '退出全屏演示' : '进入全屏演示'}
            className="hidden cursor-pointer items-center gap-1.5 border border-white/15 px-2.5 py-1.5 font-mono text-[11px] text-[#D0D5D5] transition-colors hover:border-[#C8F904] hover:text-[#C8F904] sm:inline-flex"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3 w-3" />
            ) : (
              <Maximize2 className="h-3 w-3" />
            )}
            <span>FULLSCREEN</span>
          </button>

          {initialized && scrollProgress > 8 && (
            <button
              type="button"
              onClick={onBackToTop}
              aria-label="返回顶部"
              className="inline-flex cursor-pointer items-center gap-1 border border-white/15 bg-[#15181B] px-2.5 py-1.5 font-mono text-[11px] text-[#F2F4F3] transition-colors hover:border-[#C8F904] hover:text-[#C8F904]"
            >
              <ArrowUp className="h-3 w-3" />
              <span className="hidden md:inline">BACK TO TOP</span>
            </button>
          )}
        </div>
      </div>

      {/* Hairline Reading Progress Bar */}
      <div className="h-[2px] w-full bg-white/10" aria-hidden="true">
        <div
          className="h-full bg-[#C8F904] transition-[width] duration-150 ease-out"
          style={{ width: `${initialized ? scrollProgress : 0}%` }}
        />
      </div>
    </header>
  );
}
