import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import InkWashBg from '@/components/InkWashBg';
import PageTransition from '@/components/PageTransition';
import SeasonPortal from '@/components/SeasonPortal';
import SectionReveal from '@/components/SectionReveal';
import SolarTermWheel from '@/components/SolarTermWheel';
import TermCard from '@/components/TermCard';
import { ALL_TERMS, SEASONS, getTermsBySeason, publicAsset } from '@/data/jieqi';
import { applySeasonTheme } from '@/theme/seasons';

export default function Home() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    applySeasonTheme();
  }, []);

  return (
    <PageTransition>
      <InkWashBg />
      <section
        className="relative flex min-h-[92vh] overflow-hidden"
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setOffset({
            x: ((event.clientX - rect.left) / rect.width - 0.5) * 12,
            y: ((event.clientY - rect.top) / rect.height - 0.5) * 12
          });
        }}
        onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      >
        <img
          src={publicAsset('assets/heroes/home.webp')}
          alt="二十四节气水墨主视觉"
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            transform: `translate3d(${offset.x * -0.6}px, ${offset.y * -0.6}px, 0) scale(1.04)`
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(245,241,232,0.86),rgba(245,241,232,0.48)_48%,rgba(245,241,232,0.18))]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--paper)] to-transparent" />

        <div className="section-shell relative z-10 flex items-center pb-16 pt-[var(--header-height)]">
          <div className="max-w-3xl">
            <p className="latin-label text-sm uppercase text-[color:var(--season-primary)]">
              The 24 Solar Terms
            </p>
            <h1 className="hero-title mt-5 text-[color:var(--season-deep)]">
              二十四节气
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-[color:var(--season-ink)]/78 sm:text-2xl sm:leading-10">
              以四季为骨，以节气为魂。循着太阳黄经的刻度，进入一座关于天文、农事与东方生活美学的时间展馆。
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#overview"
                className="rounded-full bg-[color:var(--season-deep)] px-6 py-3 text-sm text-white shadow-ink transition hover:-translate-y-1"
              >
                观节序
              </a>
              <a
                href="#seasons"
                className="rounded-full border border-[color:var(--line)] bg-white/42 px-6 py-3 text-sm text-[color:var(--season-deep)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-[color:var(--season-primary)]"
              >
                入四时
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="relative py-20 sm:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <SectionReveal>
            <p className="latin-label text-sm uppercase text-[color:var(--season-primary)]">
              Celestial Order
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-[color:var(--season-deep)] sm:text-5xl">
              一年二十四候，万物各有其时
            </h2>
            <p className="mt-6 text-lg leading-9 text-[color:var(--season-ink)]/76">
              节气以太阳在黄道上的位置为依据，将一年分为二十四个时间节点。它既记录寒暑往来，也映照耕作、物候、饮食与礼俗，让时间在日常生活中有了清晰的纹理。
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                ['24', '节气'],
                ['4', '四季'],
                ['360°', '太阳黄经']
              ].map(([value, label]) => (
                <div key={label} className="glass-panel rounded-[18px] px-4 py-5 text-center">
                  <div className="font-latin text-4xl text-[color:var(--season-primary)]">
                    {value}
                  </div>
                  <div className="mt-1 text-sm text-[color:var(--season-ink)]/65">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>
          <SectionReveal delay={0.08}>
            <SolarTermWheel />
          </SectionReveal>
        </div>
      </section>

      <section id="seasons" className="py-16 sm:py-24">
        <div className="section-shell">
          <SectionReveal className="mb-10 max-w-3xl">
            <p className="latin-label text-sm uppercase text-[color:var(--season-primary)]">
              Four Seasons
            </p>
            <h2 className="mt-4 text-4xl font-semibold text-[color:var(--season-deep)] sm:text-5xl">
              四时入口
            </h2>
          </SectionReveal>
          <div className="grid gap-6 lg:grid-cols-2">
            {SEASONS.map((season) => (
              <SectionReveal key={season.id}>
                <SeasonPortal season={season} terms={getTermsBySeason(season.id)} />
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="section-shell">
          <SectionReveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="latin-label text-sm uppercase text-[color:var(--season-primary)]">
                Timeline
              </p>
              <h2 className="mt-4 text-4xl font-semibold text-[color:var(--season-deep)] sm:text-5xl">
                二十四节气时间轴
              </h2>
            </div>
            <Link
              to="/season/spring"
              className="w-fit rounded-full border border-[color:var(--line)] px-5 py-3 text-sm text-[color:var(--season-deep)] transition hover:border-[color:var(--season-primary)] hover:text-[color:var(--season-primary)]"
            >
              从立春开始
            </Link>
          </SectionReveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ALL_TERMS.map((term) => (
              <SectionReveal key={term.id}>
                <TermCard term={term} compact />
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
