import { Link } from 'react-router-dom';
import { SEASONS } from '@/data/jieqi';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[color:var(--line)] bg-[rgba(245,241,232,0.62)] backdrop-blur-xl">
      <div className="section-shell py-10">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="font-calligraphy text-4xl text-[color:var(--season-deep)]">
              四时流转，节序成诗
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[color:var(--season-ink)]/70">
              春生、夏长、秋收、冬藏，二十四节气把天文、农事与生活美学编织成一条循环不息的时间长卷。
            </p>
          </div>
          <nav className="flex flex-wrap gap-2 md:justify-end" aria-label="底部四季导航">
            <Link
              to="/"
              className="rounded-full border border-[color:var(--line)] px-4 py-2 text-sm transition hover:border-[color:var(--season-primary)] hover:text-[color:var(--season-primary)]"
            >
              首页
            </Link>
            {SEASONS.map((season) => (
              <Link
                key={season.id}
                to={`/season/${season.id}`}
                className="rounded-full border border-[color:var(--line)] px-4 py-2 text-sm transition hover:border-[color:var(--season-primary)] hover:text-[color:var(--season-primary)]"
              >
                {season.name}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-[color:var(--line)] pt-5 text-xs text-[color:var(--season-ink)]/55 sm:flex-row sm:items-center sm:justify-between">
          <span>二十四节气数字展馆</span>
          <span>内容由本地数据驱动，四季循环呈现</span>
        </div>
      </div>
    </footer>
  );
}
