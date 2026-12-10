import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Logo from '../ui/Logo.jsx';
import { site } from '../../data/site.js';
import { ease } from '../../lib.js';

/** Opening moment: rings draw, brand appears, then the curtain lifts to reveal the hero. */
export default function Loader({ onDone }) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(onDone, reduced ? 200 : 1900);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream text-forest"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease }}
      role="status"
      aria-label="Loading Coral Energy Solutions"
    >
      <motion.div
        initial={{ scale: 0.7, opacity: 0, rotate: -40 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 1.3, ease }}
        className="text-gold"
      >
        <Logo className="h-20 w-20" />
      </motion.div>
      <motion.p
        className="mt-6 font-display text-3xl"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.9, ease }}
      >
        {site.name}
      </motion.p>
      <motion.p
        className="mt-2 text-sm tracking-wide text-ink/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.9 }}
      >
        {site.tagline}
      </motion.p>
    </motion.div>
  );
}
