import { useEffect, useRef } from 'react';
import type { SeasonId } from '@/data/jieqi';
import { SEASON_THEMES } from '@/theme/seasons';

interface SeasonParticlesProps {
  seasonId: SeasonId;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  angle: number;
  spin: number;
  alpha: number;
}

function makeParticle(width: number, height: number, fresh = false): Particle {
  return {
    x: Math.random() * width,
    y: fresh ? Math.random() * height : -40 - Math.random() * height * 0.3,
    size: 2 + Math.random() * 8,
    speed: 0.28 + Math.random() * 0.9,
    drift: -0.42 + Math.random() * 0.84,
    angle: Math.random() * Math.PI * 2,
    spin: -0.014 + Math.random() * 0.028,
    alpha: 0.28 + Math.random() * 0.56
  };
}

export default function SeasonParticles({ seasonId }: SeasonParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let frame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    const theme = SEASON_THEMES[seasonId];

    const readColor = (name: string, fallback: string) => {
      const value = getComputedStyle(document.documentElement)
        .getPropertyValue(name)
        .trim();
      return value || fallback;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 768 ? 28 : 76;
      particles = Array.from({ length: count }, () => makeParticle(width, height, true));
    };

    const drawParticle = (particle: Particle, primary: string, accent: string) => {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.angle);
      ctx.globalAlpha = particle.alpha;

      if (theme.particle === 'snow') {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(0, 0, particle.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else if (theme.particle === 'glow') {
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, particle.size * 1.6);
        gradient.addColorStop(0, 'rgba(255, 244, 174, 0.9)');
        gradient.addColorStop(0.45, accent);
        gradient.addColorStop(1, 'rgba(255, 244, 174, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, particle.size * 1.55, 0, Math.PI * 2);
        ctx.fill();
      } else if (theme.particle === 'leaf') {
        ctx.fillStyle = primary;
        ctx.beginPath();
        ctx.ellipse(0, 0, particle.size * 0.48, particle.size, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 252, 244, 0.38)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, -particle.size * 0.72);
        ctx.lineTo(0, particle.size * 0.72);
        ctx.stroke();
      } else {
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.ellipse(0, 0, particle.size * 0.44, particle.size * 0.86, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const tick = () => {
      const primary = readColor('--season-primary', theme.palette.primary);
      const accent = readColor('--season-accent', theme.palette.accent);
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = theme.particle === 'glow' ? 'lighter' : 'source-over';

      for (const particle of particles) {
        drawParticle(particle, primary, accent);
        particle.y += particle.speed;
        particle.x += particle.drift + Math.sin(particle.angle) * 0.18;
        particle.angle += particle.spin;

        if (particle.y > height + 44 || particle.x < -60 || particle.x > width + 60) {
          Object.assign(particle, makeParticle(width, height));
        }
      }

      frame = window.requestAnimationFrame(tick);
    };

    resize();
    tick();
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [seasonId]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-60"
      aria-hidden="true"
    />
  );
}
