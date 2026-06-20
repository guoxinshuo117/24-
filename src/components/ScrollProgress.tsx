import { motion, useScroll } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed left-0 top-0 z-[70] h-[3px] w-full origin-left bg-[color:var(--season-primary)]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
