import { motion, useReducedMotion } from 'framer-motion';
import { useMemo, useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ALL_TERMS, SEASONS, type Term } from '@/data/jieqi';

interface Point {
  x: number;
  y: number;
}

function polarToCartesian(cx: number, cy: number, radius: number, angle: number): Point {
  const radians = ((angle - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy + radius * Math.sin(radians)
  };
}

function describeArc(
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    'M',
    start.x,
    start.y,
    'A',
    radius,
    radius,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y
  ].join(' ');
}

function angleForTerm(term: Term) {
  return -90 + (term.order - 1) * 15;
}

export default function SolarTermWheel() {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState<Term>(ALL_TERMS[0]);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, rotate: 0 });

  const seasonArcs = useMemo(
    () =>
      SEASONS.map((season, index) => ({
        season,
        d: describeArc(300, 300, 220, -90 + index * 90 + 2, -90 + (index + 1) * 90 - 2)
      })),
    []
  );

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: y * -7, rotateY: x * 7, rotate: x * 2.4 });
  };

  const handleLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, rotate: 0 });
  };

  const openTerm = (term: Term) => navigate(`/term/${term.id}`);

  const handleKeyDown = (event: KeyboardEvent<SVGGElement>, term: Term) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openTerm(term);
    }
  };

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[42rem] [perspective:1200px]"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        className="h-full w-full"
        animate={tilt}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <svg
          viewBox="0 0 600 600"
          className="h-full w-full drop-shadow-[0_26px_60px_rgba(44,36,24,0.12)]"
          aria-label="二十四节气交互圆盘"
        >
          <defs>
            <radialGradient id="wheel-paper" cx="50%" cy="48%" r="56%">
              <stop offset="0%" stopColor="#fffaf0" stopOpacity="0.95" />
              <stop offset="72%" stopColor="var(--season-light)" stopOpacity="0.74" />
              <stop offset="100%" stopColor="var(--paper)" stopOpacity="0.54" />
            </radialGradient>
            <filter id="wheel-noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" />
              <feColorMatrix type="saturate" values="0" />
              <feComponentTransfer>
                <feFuncA type="table" tableValues="0 0.12" />
              </feComponentTransfer>
            </filter>
          </defs>

          <circle cx="300" cy="300" r="250" fill="url(#wheel-paper)" />
          <circle cx="300" cy="300" r="250" filter="url(#wheel-noise)" opacity="0.38" />
          <circle
            cx="300"
            cy="300"
            r="236"
            fill="none"
            stroke="rgba(70, 55, 34, 0.14)"
            strokeWidth="1"
          />

          {seasonArcs.map(({ season, d }) => (
            <path
              key={season.id}
              d={d}
              fill="none"
              stroke={season.palette.primary}
              strokeWidth="18"
              strokeLinecap="round"
              opacity="0.72"
            />
          ))}

          <circle
            cx="300"
            cy="300"
            r="166"
            fill="none"
            stroke="rgba(70, 55, 34, 0.10)"
            strokeWidth="1"
          />

          {ALL_TERMS.map((term) => {
            const angle = angleForTerm(term);
            const outer = polarToCartesian(300, 300, 228, angle);
            const inner = polarToCartesian(300, 300, 184, angle);
            const label = polarToCartesian(300, 300, 258, angle);
            const isActive = active.id === term.id;
            const season = SEASONS.find((item) => item.id === term.season);

            return (
              <g
                key={term.id}
                role="button"
                tabIndex={0}
                aria-label={`${term.name}，${term.solarDate}`}
                className="cursor-pointer outline-none"
                onMouseEnter={() => setActive(term)}
                onFocus={() => setActive(term)}
                onClick={() => openTerm(term)}
                onKeyDown={(event) => handleKeyDown(event, term)}
              >
                <line
                  x1={inner.x}
                  y1={inner.y}
                  x2={outer.x}
                  y2={outer.y}
                  stroke={season?.palette.primary ?? 'var(--season-primary)'}
                  strokeWidth={isActive ? 4 : 2}
                  strokeLinecap="round"
                  opacity={isActive ? 0.95 : 0.52}
                />
                <circle
                  cx={outer.x}
                  cy={outer.y}
                  r={isActive ? 9 : 5.5}
                  fill={season?.palette.accent ?? 'var(--season-accent)'}
                  opacity={isActive ? 0.98 : 0.72}
                />
                <text
                  x={label.x}
                  y={label.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="select-none fill-[var(--season-ink)] font-serifcn text-[15px]"
                  opacity={isActive ? 1 : 0.68}
                >
                  {term.name}
                </text>
              </g>
            );
          })}

          <circle
            cx="300"
            cy="300"
            r="116"
            fill="rgba(255, 252, 244, 0.7)"
            stroke="rgba(70, 55, 34, 0.12)"
          />
          <text
            x="300"
            y="274"
            textAnchor="middle"
            className="fill-[var(--season-primary)] font-latin text-[15px] uppercase tracking-[0.12em]"
          >
            {String(active.order).padStart(2, '0')} / 24
          </text>
          <text
            x="300"
            y="322"
            textAnchor="middle"
            className="fill-[var(--season-deep)] font-calligraphy text-[64px]"
          >
            {active.name}
          </text>
          <text
            x="300"
            y="358"
            textAnchor="middle"
            className="fill-[var(--season-ink)] font-serifcn text-[16px]"
            opacity="0.72"
          >
            {active.solarDate} · 太阳黄经 {active.sunLongitude}°
          </text>
        </svg>
      </motion.div>
    </div>
  );
}
