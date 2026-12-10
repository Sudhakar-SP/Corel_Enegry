import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

function Word({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.27em] inline-block">
      {word}
    </motion.span>
  );
}

/** Text that "lights up" word by word as the reader scrolls through it. */
export default function ScrollWords({ text, className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.55'] });
  const words = text.split(' ');

  if (reduce) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = Math.min(start + 1.6 / words.length, 1);
        return <Word key={i} word={w} progress={scrollYProgress} range={[start, end]} />;
      })}
    </p>
  );
}
