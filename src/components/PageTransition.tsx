import { motion } from 'framer-motion';
import type { PropsWithChildren } from 'react';

interface PageTransitionProps extends PropsWithChildren {
  className?: string;
}

export default function PageTransition({
  children,
  className = ''
}: PageTransitionProps) {
  return (
    <motion.main
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.32, ease: 'easeInOut' }}
    >
      {children}
    </motion.main>
  );
}
