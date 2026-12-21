import { useEffect, useRef } from 'react';

interface NetworkCanvasProps {
  mode: 'intro' | 'outro';
  className?: string;
}

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

/**
 * Lightweight monochrome point-line network canvas for Intro & Outro screens.
 * Respects prefers-reduced-motion and caps particle count for steady 60fps.
 */
export function NetworkCanvas({ mode, className = '' }: NetworkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 22 : 44;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const nodes: NodeParticle[] = Array.from({ length: count }, (_, i) => {
      const rx = ((i * 0.61803398875 + 0.13) % 1);
      const ry = ((i * 0.75487766625 + 0.29) % 1);
      const angle = (i * 2.39996) % (Math.PI * 2);
      const speed = (0.14 + (i % 5) * 0.035) * (mode === 'outro' ? 0.65 : 1);
      return {
        x: rx * width,
        y: ry * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: i % 7 === 0 ? 2.2 : 1.3,
      };
    });

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle coordinate crosshairs
      ctx.strokeStyle = 'rgba(242, 244, 243, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width * 0.5, 0);
      ctx.lineTo(width * 0.5, height);
      ctx.moveTo(0, height * 0.5);
      ctx.lineTo(width, height * 0.5);
      ctx.stroke();

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * (mode === 'outro' ? 0.14 : 0.2);
            ctx.strokeStyle =
              i % 9 === 0
                ? `rgba(200, 249, 4, ${alpha * 0.9})`
                : `rgba(242, 244, 243, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle =
          i % 9 === 0 ? 'rgba(200, 249, 4, 0.65)' : 'rgba(242, 244, 243, 0.42)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}

interface TrailDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

/**
 * Lightweight mouse-trail canvas overlay across desktop viewports.
 * Strictly capped particle count and automatically disabled on coarse pointers or reduced motion.
 */
export function MouseParticleTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer || window.innerWidth < 768) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: TrailDot[] = [];
    const maxParticles = 32;
    let lastSpawn = 0;
    let rafId = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastSpawn < 24) return;
      lastSpawn = now;

      if (particles.length >= maxParticles) {
        particles.shift();
      }
      particles.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6 - 0.25,
        life: 1,
        maxLife: 1,
      });

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.035;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = p.life * 0.55;
        ctx.fillStyle = i % 4 === 0 ? `rgba(200, 249, 4, ${alpha})` : `rgba(242, 244, 243, ${alpha * 0.7})`;
        ctx.fillRect(p.x - 1.2, p.y - 1.2, 2.4, 2.4);
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
