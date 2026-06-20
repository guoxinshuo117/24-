import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import type { Season, Term } from '@/data/jieqi';
import { publicAsset } from '@/data/jieqi';

interface SeasonPortalProps {
  season: Season;
  terms: Term[];
}

export default function SeasonPortal({ season, terms }: SeasonPortalProps) {
  const style = {
    '--portal-primary': season.palette.primary,
    '--portal-accent': season.palette.accent,
    '--portal-deep': season.palette.deep,
    backgroundImage: `linear-gradient(135deg, color-mix(in srgb, ${season.palette.deep} 68%, transparent), color-mix(in srgb, ${season.palette.primary} 42%, transparent)), url(${publicAsset(
      `assets/heroes/${season.id}.webp`
    )})`
  } as CSSProperties;

  return (
    <motion.article
      whileHover={{ y: -10 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="group"
    >
      <Link
        to={`/season/${season.id}`}
        className="relative flex min-h-[24rem] overflow-hidden rounded-[20px] border border-white/30 bg-cover bg-center p-6 text-white shadow-ink sm:min-h-[28rem] sm:p-8"
        style={style}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(255,255,255,0.32),transparent_24rem)] opacity-70 transition group-hover:opacity-100" />
        <div className="absolute inset-x-8 bottom-8 top-8 rounded-[18px] border border-white/18 opacity-50" />
        <div className="relative z-10 flex w-full flex-col justify-between">
          <div>
            <p className="latin-label text-xs uppercase text-white/72">
              {season.id}
            </p>
            <h3 className="mt-2 font-calligraphy text-[6rem] leading-none drop-shadow-sm sm:text-[7.5rem]">
              {season.name}
            </h3>
            <p className="mt-3 text-2xl font-semibold">{season.title}</p>
          </div>
          <div>
            <div className="mb-5 h-px w-full bg-gradient-to-r from-white/0 via-white/55 to-white/0" />
            <div className="grid grid-cols-3 gap-2">
              {terms.map((term) => (
                <span
                  key={term.id}
                  className="rounded-full border border-white/24 bg-white/14 px-3 py-2 text-center text-sm backdrop-blur-md"
                >
                  {term.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
