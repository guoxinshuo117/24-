import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          aria-label="回到顶部"
          className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full border border-[color:var(--line)] bg-[rgba(255,252,244,0.76)] text-xl text-[color:var(--season-deep)] shadow-ink backdrop-blur-xl transition hover:-translate-y-1 hover:border-[color:var(--season-primary)] sm:bottom-8 sm:right-8"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 18 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
