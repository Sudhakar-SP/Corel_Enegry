import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Img from './Img.jsx';

/**
 * Image that moves slower than the page and slowly zooms while it crosses the viewport.
 * `speed` is a percentage of travel (keep <= 10 so edges never show).
 * `zoom` is [scaleAtEnter, scaleAtExit] - e.g. [1.2, 1] gives a zoom-out as you scroll.
 */
export default function ParallaxImage({
  src, alt, speed = 9, zoom = [1.12, 1.02], className = '', imgClassName = '',
  eager = false, fallbackIcon, fallbackText,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed}%`, `${speed}%`]);
  const scale = useTransform(scrollYProgress, [0, 1], zoom);

  return (
    <div ref={ref} className={`relative isolate overflow-hidden ${className}`}>
      <motion.div
        style={reduce ? undefined : { y, scale }}
        className="absolute -inset-y-[15%] inset-x-0 will-change-transform"
      >
        <Img
          src={src}
          alt={alt}
          eager={eager}
          fallbackIcon={fallbackIcon}
          fallbackText={fallbackText}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
}
