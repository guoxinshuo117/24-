import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { SEASONS } from '@/data/jieqi';

const linkBase =
  'rounded-full px-3 py-2 text-sm transition hover:bg-[rgba(255,255,255,0.42)] hover:text-[color:var(--season-primary)]';

export default function AppHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const nav = (
    <>
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `${linkBase} ${isActive ? 'bg-white/50 text-[color:var(--season-primary)]' : ''}`
        }
      >
        首页
      </NavLink>
      {SEASONS.map((season) => (
        <NavLink
          key={season.id}
          to={`/season/${season.id}`}
          className={({ isActive }) =>
            `${linkBase} ${isActive ? 'bg-white/50 text-[color:var(--season-primary)]' : ''}`
          }
        >
          {season.name}
        </NavLink>
      ))}
    </>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[60] transition duration-300 ${
        scrolled
          ? 'border-b border-[color:var(--line)] bg-[rgba(245,241,232,0.72)] shadow-[0_14px_42px_rgba(40,32,20,0.08)] backdrop-blur-2xl'
          : 'bg-transparent'
      }`}
    >
      <div className="section-shell flex h-[var(--header-height)] items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3" aria-label="二十四节气首页">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-[color:var(--line)] bg-white/35 font-calligraphy text-2xl text-[color:var(--season-deep)] backdrop-blur-md transition group-hover:border-[color:var(--season-primary)]">
            气
          </span>
          <span>
            <span className="block text-base font-semibold leading-tight text-[color:var(--season-deep)]">
              二十四节气
            </span>
            <span className="latin-label block text-[0.68rem] uppercase text-[color:var(--season-ink)]/58">
              The 24 Solar Terms
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center rounded-full border border-[color:var(--line)] bg-white/26 p-1 backdrop-blur-xl md:flex"
          aria-label="主导航"
        >
          {nav}
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-[color:var(--line)] bg-white/40 text-[color:var(--season-deep)] backdrop-blur-xl md:hidden"
          aria-label="打开导航"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="relative h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-current transition ${
                open ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-2 h-px w-5 bg-current transition ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-4 h-px w-5 bg-current transition ${
                open ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            className="section-shell pb-4 md:hidden"
            aria-label="移动端导航"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <div className="glass-panel grid grid-cols-2 gap-2 rounded-[18px] p-3">
              {nav}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
