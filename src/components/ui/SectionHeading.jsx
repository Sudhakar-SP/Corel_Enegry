import { motion } from 'framer-motion';
import { ease } from '../../lib.js';

// The trigger sits on the heading itself (not on the masked lines) so scroll detection
// keeps working even while the lines are hidden below their mask.
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const line = { hidden: { y: '110%' }, show: { y: 0, transition: { duration: 1, ease } } };

/** Heading whose lines rise out of a mask, followed by a gold line that draws itself. */
export default function SectionHeading({ lines, intro, align = 'left', light = false, as = 'h2' }) {
  const center = align === 'center';
  const Tag = motion[as];
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
      <Tag
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        className={`text-4xl leading-[1.08] sm:text-5xl lg:text-6xl ${light ? '!text-ivory' : ''}`}
      >
        {lines.map((l) => (
          <span key={l} className="block overflow-hidden pb-1">
            <motion.span variants={line} className="block">
              {l}
            </motion.span>
          </span>
        ))}
      </Tag>
      <motion.span
        aria-hidden="true"
        className={`mt-6 block h-px w-24 origin-left bg-gold ${center ? 'mx-auto origin-center' : ''}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease, delay: 0.3 }}
      />
      {intro && (
        <p className={`mt-6 text-lg leading-relaxed ${light ? 'text-ivory/80' : 'text-ink/75'}`}>{intro}</p>
      )}
    </div>
  );
}
