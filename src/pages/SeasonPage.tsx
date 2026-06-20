import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import InkWashBg from '@/components/InkWashBg';
import PageTransition from '@/components/PageTransition';
import SeasonParticles from '@/components/SeasonParticles';
import SectionReveal from '@/components/SectionReveal';
import TermCard from '@/components/TermCard';
import {
  getAdjacentSeason,
  getSeason,
  getTermsBySeason,
  publicAsset,
  type SeasonId
} from '@/data/jieqi';
import { applySeasonTheme } from '@/theme/seasons';
import NotFound from './NotFound';

export default function SeasonPage() {
  const { seasonId } = useParams();
  const season = getSeason(seasonId);
  const terms = getTermsBySeason(seasonId);

  useEffect(() => {
    if (season) applySeasonTheme(season.id);
  }, [season]);

  if (!season) return <NotFound />;

  const prev = getAdjacentSeason(season.id, 'prev');
  const next = getAdjacentSeason(season.id, 'next');

  return (
    <PageTransition>
      <InkWashBg />
      <SeasonParticles seasonId={season.id as SeasonId} />
      <section className="relative isolate flex min-h-[78vh] overflow-hidden pt-[var(--header-height)]">
        <img
          src={publicAsset(`assets/heroes/${season.id}.webp`)}
          alt={`${season.name}季水墨主视觉`}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: `linear-gradient(90deg, ${season.palette.light} 0%, color-mix(in srgb, ${season.palette.light} 72%, transparent) 44%, color-mix(in srgb, ${season.palette.deep} 36%, transparent) 100%)`
          }}
        />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-[var(--paper)] to-transparent" />
        <div className="section-shell flex items-center py-20">
          <div className="max-w-4xl">
            <p className="latin-label text-sm uppercase text-[color:var(--season-primary)]">
              {season.id} · {season.title}
            </p>
            <h1 className="mt-4 font-calligraphy text-[8rem] leading-none text-[color:var(--season-deep)] sm:text-[12rem]">
              {season.name}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-9 text-[color:var(--season-ink)]/78 sm:text-xl sm:leading-10">
              {season.intro}
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-16 sm:py-24">
        <div className="section-shell">
          <SectionReveal className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="latin-label text-sm uppercase text-[color:var(--season-primary)]">
                Seasonal Gallery
              </p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight text-[color:var(--season-deep)] sm:text-5xl">
                {season.title}，六气成章
              </h2>
            </div>
            <div className="glass-panel rounded-[20px] p-6 sm:p-8">
              <p className="text-lg leading-9 text-[color:var(--season-ink)]/76">
                {terms
                  .map((term) => `${term.name}启${term.subtitle}`)
                  .join('，')}
                。由初入到深时，气候、物候与农事层层递进，构成这一季完整的时间面貌。
              </p>
            </div>
          </SectionReveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {terms.map((term) => (
              <SectionReveal key={term.id}>
                <TermCard term={term} />
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="section-shell grid gap-4 sm:grid-cols-3">
          <Link
            to={`/season/${prev.id}`}
            className="glass-panel rounded-[18px] p-5 transition hover:-translate-y-1 hover:border-[color:var(--season-primary)]"
          >
            <p className="text-sm text-[color:var(--season-ink)]/58">上一季</p>
            <p className="mt-2 text-2xl font-semibold text-[color:var(--season-deep)]">
              {prev.name} · {prev.title}
            </p>
          </Link>
          <Link
            to="/"
            className="glass-panel rounded-[18px] p-5 text-center transition hover:-translate-y-1 hover:border-[color:var(--season-primary)]"
          >
            <p className="text-sm text-[color:var(--season-ink)]/58">返回</p>
            <p className="mt-2 text-2xl font-semibold text-[color:var(--season-deep)]">
              首页
            </p>
          </Link>
          <Link
            to={`/season/${next.id}`}
            className="glass-panel rounded-[18px] p-5 text-right transition hover:-translate-y-1 hover:border-[color:var(--season-primary)]"
          >
            <p className="text-sm text-[color:var(--season-ink)]/58">下一季</p>
            <p className="mt-2 text-2xl font-semibold text-[color:var(--season-deep)]">
              {next.name} · {next.title}
            </p>
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
