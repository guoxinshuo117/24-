import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import InkWashBg from '@/components/InkWashBg';
import PageTransition from '@/components/PageTransition';
import SeasonParticles from '@/components/SeasonParticles';
import SectionReveal from '@/components/SectionReveal';
import { getSeason, getTerm, nextTerm, prevTerm, publicAsset } from '@/data/jieqi';
import type { TermSection } from '@/data/jieqi';
import { applySeasonTheme } from '@/theme/seasons';
import NotFound from './NotFound';

function sectionAnchor(section: TermSection, index: number) {
  return `section-${index + 1}-${section.key || section.title}`.replace(/\s+/g, '-');
}

export default function TermPage() {
  const { termId } = useParams();
  const term = getTerm(termId);
  const season = term ? getSeason(term.season) : undefined;

  useEffect(() => {
    if (term) applySeasonTheme(term.season);
  }, [term]);

  if (!term || !season) return <NotFound />;

  const previous = prevTerm(term.order);
  const next = nextTerm(term.order);

  return (
    <PageTransition>
      <InkWashBg />
      <SeasonParticles seasonId={term.season} />
      <section className="relative isolate flex min-h-[80vh] items-end overflow-hidden pt-[var(--header-height)]">
        <div
          className="absolute inset-0 -z-30"
          style={{
            background: `radial-gradient(circle at 72% 22%, ${season.palette.g1}, transparent 30rem), linear-gradient(135deg, ${season.palette.light}, ${season.palette.g1} 58%, ${season.palette.g2})`
          }}
        />
        <img
          src={publicAsset(`assets/terms/${term.id}.webp`)}
          alt={`${term.name} 意象`}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: `linear-gradient(180deg, color-mix(in srgb, ${season.palette.light} 30%, transparent) 0%, transparent 30%, transparent 52%, color-mix(in srgb, ${season.palette.light} 82%, transparent) 100%)`
          }}
        />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-[var(--paper)] to-transparent" />
        <div className="pointer-events-none absolute right-[-5rem] top-16 -z-10 font-calligraphy text-[15rem] leading-none text-[color:var(--season-deep)] opacity-[0.08] sm:text-[24rem]">
          {term.name}
        </div>
        <div className="section-shell relative w-full pb-14 pt-10">
          <nav className="mb-7 flex flex-wrap items-center gap-2 text-sm text-[color:var(--season-ink)]/70">
            <Link to="/" className="hover:text-[color:var(--season-primary)]">
              首页
            </Link>
            <span>/</span>
            <Link
              to={`/season/${season.id}`}
              className="hover:text-[color:var(--season-primary)]"
            >
              {season.name}季
            </Link>
            <span>/</span>
            <span>{term.name}</span>
          </nav>
          <p className="latin-label text-sm uppercase text-[color:var(--season-primary)]">
            {term.pinyin} · No. {String(term.order).padStart(2, '0')}
          </p>
          <h1 className="hero-title mt-4 text-[color:var(--season-deep)]">
            {term.name}
          </h1>
          <p className="mt-5 text-2xl font-semibold text-[color:var(--season-deep)] sm:text-3xl">
            {term.subtitle}
          </p>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-[color:var(--season-ink)]/80">
            {term.title}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="rounded-full border border-[color:var(--line)] bg-white/55 px-4 py-2 text-sm backdrop-blur-xl">
              {term.solarDate}
            </span>
            <span className="rounded-full border border-[color:var(--line)] bg-white/55 px-4 py-2 text-sm backdrop-blur-xl">
              太阳黄经 {term.sunLongitude}°
            </span>
            <span className="rounded-full border border-[color:var(--line)] bg-white/55 px-4 py-2 text-sm backdrop-blur-xl">
              {season.name} · {season.title}
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="section-shell grid gap-8 lg:grid-cols-[1.45fr_0.85fr] lg:items-start">
          <SectionReveal>
            <p className="latin-label text-sm uppercase text-[color:var(--season-primary)]">
              Overview
            </p>
            <p className="mt-4 text-xl leading-9 text-[color:var(--season-ink)]/82">
              {term.summary}
            </p>
          </SectionReveal>
          <SectionReveal delay={0.06}>
            <aside className="glass-panel rounded-[20px] p-6 sm:p-7">
              <p className="latin-label text-xs uppercase text-[color:var(--season-primary)]">
                Visual Keywords
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {term.visualKeywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-full border border-[color:var(--line)] bg-white/40 px-3 py-2 text-sm text-[color:var(--season-deep)]"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </aside>
          </SectionReveal>
        </div>
      </section>

      <section className="py-12">
        <div className="section-shell">
          <SectionReveal className="grid gap-4 md:grid-cols-3">
            {term.phenology.map((item, index) => (
              <div key={item} className="glass-panel rounded-[18px] p-6">
                <p className="font-latin text-4xl text-[color:var(--season-primary)]">
                  {index + 1}
                </p>
                <p className="mt-4 text-xl font-semibold text-[color:var(--season-deep)]">
                  {item}
                </p>
              </div>
            ))}
          </SectionReveal>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="glass-panel rounded-[18px] p-4">
              <p className="px-2 pb-3 text-sm font-semibold text-[color:var(--season-deep)]">
                文章目录
              </p>
              <nav className="flex max-h-[70vh] gap-2 overflow-x-auto lg:block lg:space-y-1 lg:overflow-visible">
                {term.sections.map((section, index) => (
                  <a
                    key={section.key}
                    href={`#${sectionAnchor(section, index)}`}
                    className="block shrink-0 rounded-full px-3 py-2 text-sm text-[color:var(--season-ink)]/68 transition hover:bg-white/42 hover:text-[color:var(--season-primary)] lg:rounded-[10px]"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article className="space-y-8">
            {term.sections.map((section, index) => (
              <SectionReveal key={section.key}>
                <section
                  id={sectionAnchor(section, index)}
                  className="glass-panel scroll-mt-28 rounded-[20px] p-6 sm:p-9"
                >
                  <div className="mb-5 flex items-center gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[color:var(--season-primary)] font-latin text-lg text-white">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h2 className="text-2xl font-semibold text-[color:var(--season-deep)] sm:text-3xl">
                      {section.title}
                    </h2>
                  </div>
                  <div className="article-prose">
                    <p>{section.content}</p>
                  </div>
                </section>
              </SectionReveal>
            ))}
          </article>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="section-shell grid gap-6 lg:grid-cols-2">
          <SectionReveal>
            <div className="glass-panel h-full rounded-[20px] p-6 sm:p-8">
              <p className="latin-label text-sm uppercase text-[color:var(--season-primary)]">
                Customs
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[color:var(--season-deep)]">
                民俗
              </h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {term.customs.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[color:var(--line)] bg-white/42 px-4 py-2 text-sm text-[color:var(--season-deep)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.05}>
            <div className="glass-panel h-full rounded-[20px] p-6 sm:p-8">
              <p className="latin-label text-sm uppercase text-[color:var(--season-primary)]">
                Foods
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[color:var(--season-deep)]">
                饮食
              </h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {term.foods.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[color:var(--line)] bg-white/42 px-4 py-2 text-sm text-[color:var(--season-deep)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="section-shell">
          <SectionReveal className="mb-8">
            <p className="latin-label text-sm uppercase text-[color:var(--season-primary)]">
              Poems
            </p>
            <h2 className="mt-3 text-4xl font-semibold text-[color:var(--season-deep)]">
              诗词
            </h2>
          </SectionReveal>
          <div className="grid gap-5 lg:grid-cols-2">
            {term.poems.map((poem, index) => (
              <SectionReveal key={`${poem.title ?? poem.text}-${index}`}>
                <figure className="glass-panel relative h-full overflow-hidden rounded-[20px] p-7 sm:p-9">
                  <span className="absolute -left-2 -top-8 font-latin text-[8rem] leading-none text-[color:var(--season-primary)] opacity-10">
                    “
                  </span>
                  <blockquote className="relative whitespace-pre-line text-xl leading-10 text-[color:var(--season-deep)]">
                    {poem.text}
                  </blockquote>
                  {(poem.author || poem.title) && (
                    <figcaption className="mt-6 text-sm text-[color:var(--season-ink)]/62">
                      {poem.author ? `〔${poem.author}〕` : ''}
                      {poem.title ?? ''}
                    </figcaption>
                  )}
                </figure>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="section-shell grid gap-4 md:grid-cols-3">
          <Link
            to={`/term/${previous.id}`}
            className="glass-panel rounded-[18px] p-5 transition hover:-translate-y-1 hover:border-[color:var(--season-primary)]"
          >
            <p className="text-sm text-[color:var(--season-ink)]/58">上一节气</p>
            <p className="mt-2 font-calligraphy text-4xl text-[color:var(--season-deep)]">
              {previous.name}
            </p>
            <p className="mt-1 text-sm text-[color:var(--season-ink)]/62">
              {previous.solarDate}
            </p>
          </Link>
          <Link
            to={`/season/${season.id}`}
            className="glass-panel rounded-[18px] p-5 text-center transition hover:-translate-y-1 hover:border-[color:var(--season-primary)]"
          >
            <p className="text-sm text-[color:var(--season-ink)]/58">返回</p>
            <p className="mt-2 text-2xl font-semibold text-[color:var(--season-deep)]">
              {season.name}季
            </p>
          </Link>
          <Link
            to={`/term/${next.id}`}
            className="glass-panel rounded-[18px] p-5 text-right transition hover:-translate-y-1 hover:border-[color:var(--season-primary)]"
          >
            <p className="text-sm text-[color:var(--season-ink)]/58">下一节气</p>
            <p className="mt-2 font-calligraphy text-4xl text-[color:var(--season-deep)]">
              {next.name}
            </p>
            <p className="mt-1 text-sm text-[color:var(--season-ink)]/62">
              {next.solarDate}
            </p>
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
