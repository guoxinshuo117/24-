import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import InkWashBg from '@/components/InkWashBg';
import PageTransition from '@/components/PageTransition';
import { applySeasonTheme } from '@/theme/seasons';

export default function NotFound() {
  useEffect(() => {
    applySeasonTheme();
  }, []);

  return (
    <PageTransition>
      <InkWashBg />
      <section className="section-shell flex min-h-screen items-center justify-center pb-20 pt-[var(--header-height)]">
        <div className="glass-panel max-w-xl rounded-[20px] p-8 text-center sm:p-10">
          <p className="font-latin text-6xl text-[color:var(--season-primary)]">404</p>
          <h1 className="mt-4 text-3xl font-semibold text-[color:var(--season-deep)]">
            此处暂无节序
          </h1>
          <p className="mt-4 leading-8 text-[color:var(--season-ink)]/70">
            这条路径没有对应的四季或节气内容。回到首页，可以重新从节气圆盘或四季入口进入。
          </p>
          <Link
            to="/"
            className="mt-7 inline-flex rounded-full bg-[color:var(--season-deep)] px-6 py-3 text-sm text-white transition hover:-translate-y-1"
          >
            返回首页
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
