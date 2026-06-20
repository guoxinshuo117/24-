import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { publicAsset, type Term } from '@/data/jieqi';
import { SEASON_THEMES } from '@/theme/seasons';

interface TermCardProps {
  term: Term;
  compact?: boolean;
}

export default function TermCard({ term, compact = false }: TermCardProps) {
  const theme = SEASON_THEMES[term.season];
  const style = {
    '--card-primary': theme.palette.primary,
    '--card-accent': theme.palette.accent,
    '--card-deep': theme.palette.deep,
    '--card-light': theme.palette.light
  } as CSSProperties;

  return (
    <motion.article
      style={style}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="group h-full"
    >
      <Link
        to={`/term/${term.id}`}
        className="glass-panel relative flex h-full min-h-[13.5rem] flex-col overflow-hidden rounded-[18px] transition duration-300 hover:border-[color:var(--card-primary)]"
        aria-label={`查看${term.name}`}
      >
        <div
          data-img-wrap
          className={`relative w-full shrink-0 overflow-hidden ${compact ? 'h-28' : 'h-36'}`}
        >
          <img
            src={publicAsset(`assets/terms/${term.id}.webp`)}
            alt={`${term.name} · ${term.subtitle}`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.06]"
            onError={(event) => {
              const wrap = event.currentTarget.closest(
                '[data-img-wrap]'
              ) as HTMLElement | null;
              if (wrap) wrap.style.display = 'none';
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-1"
            style={{
              background: `linear-gradient(90deg, ${theme.palette.primary}, ${theme.palette.accent})`
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `linear-gradient(180deg, transparent 50%, color-mix(in srgb, ${theme.palette.light} 88%, transparent))`
            }}
          />
        </div>
        <div className="relative flex flex-1 flex-col p-5 sm:p-6">
          <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-[color:var(--card-primary)] opacity-[0.10] blur-2xl transition group-hover:opacity-20" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="latin-label text-xs uppercase text-[color:var(--card-primary)]">
                No. {String(term.order).padStart(2, '0')}
              </p>
              <h3 className="mt-2 font-calligraphy text-5xl leading-none text-[color:var(--card-deep)]">
                {term.name}
              </h3>
            </div>
            <div className="rounded-full border border-[color:var(--line)] bg-white/40 px-3 py-1 text-sm text-[color:var(--card-deep)]">
              {term.solarDate}
            </div>
          </div>
          <p className="mt-5 text-lg font-semibold text-[color:var(--card-deep)]">
            {term.subtitle}
          </p>
          <p
            className={`mt-3 text-sm leading-7 text-[color:var(--season-ink)]/75 ${
              compact ? 'line-clamp-2' : 'line-clamp-3'
            }`}
          >
            {term.summary}
          </p>
          <div className="mt-auto flex items-center justify-between pt-5">
            <span className="latin-label text-sm text-[color:var(--card-primary)]">
              {term.pinyin}
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-[color:var(--line)] bg-white/40 text-[color:var(--card-deep)] transition group-hover:translate-x-1 group-hover:border-[color:var(--card-primary)]">
              →
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
