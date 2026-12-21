import { useCallback, useEffect, useState } from 'react';
import { HudNavbar, CHAPTERS } from './components/HudNavbar';
import { MouseParticleTrail } from './components/ParticleBackground';
import { ConceptInspector } from './components/ConceptInspector';
import { EconomistModal } from './components/EconomistModal';
import { IntroSection } from './components/sections/IntroSection';
import { SmithSection } from './components/sections/SmithSection';
import { ClassicalSection } from './components/sections/ClassicalSection';
import { MillSection } from './components/sections/MillSection';
import { MarginalismSection } from './components/sections/MarginalismSection';
import { MarshallSection } from './components/sections/MarshallSection';
import { ConclusionSection } from './components/sections/ConclusionSection';
import { OutroSection } from './components/sections/OutroSection';
import { computeScrollProgress } from './utils/economicsMath';

export default function App() {
  const [initialized, setInitialized] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  });
  const [activeChapterId, setActiveChapterId] = useState<string>('part-00');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isOutroVisible, setIsOutroVisible] = useState<boolean>(false);
  const [activeConceptId, setActiveConceptId] = useState<string | null>(null);
  const [activeEconomistId, setActiveEconomistId] = useState<string | null>(null);

  const jumpToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInitialize = useCallback(() => {
    setInitialized(true);
    window.setTimeout(() => {
      const part01 = document.getElementById('part-01');
      if (part01) {
        part01.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const handleBackToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard support: Enter to initialize on Part 00, Escape to close active inspector/modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeConceptId) {
          setActiveConceptId(null);
        } else if (activeEconomistId) {
          setActiveEconomistId(null);
        }
      } else if (e.key === 'Enter' && !initialized && activeChapterId === 'part-00') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag !== 'BUTTON' && tag !== 'A' && tag !== 'INPUT') {
          e.preventDefault();
          handleInitialize();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeConceptId, activeEconomistId, initialized, activeChapterId, handleInitialize]);

  // Auto-scroll straight to Part 01 if ?autostart=1 is provided
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isAuto = new URLSearchParams(window.location.search).get('autostart') === '1';
    if (isAuto) {
      setInitialized(true);
    }
  }, []);

  // Scroll tracking for HUD progress %, active chapter highlight, and outro dimming
  useEffect(() => {
    const updateScrollState = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = window.innerHeight;
      setScrollProgress(computeScrollProgress(scrollTop, scrollHeight, clientHeight));

      // If user scrolls past Intro manually, mark system initialized automatically
      if (!initialized && scrollTop > clientHeight * 0.45) {
        setInitialized(true);
      }

      const probeY = clientHeight * 0.35;
      let current = CHAPTERS[0].id;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY) {
            current = ch.id;
          }
        }
      }
      setActiveChapterId(current);

      const outroEl = document.getElementById('part-07');
      if (outroEl) {
        const rect = outroEl.getBoundingClientRect();
        setIsOutroVisible(rect.top < clientHeight * 0.5);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [initialized]);

  const handleToggleConcept = useCallback((id: string) => {
    setActiveEconomistId(null);
    setActiveConceptId((prev) => (prev === id ? null : id));
  }, []);

  const handleOpenEconomist = useCallback((id: string) => {
    setActiveConceptId(null);
    setActiveEconomistId(id);
  }, []);

  return (
    <div className="min-h-screen bg-[#090A0B] text-[#F2F4F3]">
      <MouseParticleTrail />

      <HudNavbar
        initialized={initialized}
        activeChapterId={activeChapterId}
        scrollProgress={scrollProgress}
        isOutroVisible={isOutroVisible}
        onJumpTo={(id) => {
          setInitialized(true);
          jumpToSection(id);
        }}
        onBackToTop={handleBackToTop}
      />

      <main>
        <IntroSection initialized={initialized} onInitialize={handleInitialize} />

        <SmithSection
          activeConceptId={activeConceptId}
          onSelectConcept={handleToggleConcept}
          onOpenEconomist={handleOpenEconomist}
        />

        <ClassicalSection
          activeConceptId={activeConceptId}
          onSelectConcept={handleToggleConcept}
          onOpenEconomist={handleOpenEconomist}
        />

        <MillSection
          activeConceptId={activeConceptId}
          onSelectConcept={handleToggleConcept}
          onOpenEconomist={handleOpenEconomist}
        />

        <MarginalismSection
          activeConceptId={activeConceptId}
          onSelectConcept={handleToggleConcept}
          onOpenEconomist={handleOpenEconomist}
        />

        <MarshallSection
          activeConceptId={activeConceptId}
          onSelectConcept={handleToggleConcept}
          onOpenEconomist={handleOpenEconomist}
        />

        <ConclusionSection />

        <OutroSection onBackToTop={handleBackToTop} />
      </main>

      <ConceptInspector
        conceptId={activeConceptId}
        onClose={() => setActiveConceptId(null)}
      />

      <EconomistModal
        economistId={activeEconomistId}
        onClose={() => setActiveEconomistId(null)}
      />
    </div>
  );
}
