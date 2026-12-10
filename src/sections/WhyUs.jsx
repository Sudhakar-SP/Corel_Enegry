import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Icon from '../components/ui/Icon.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import AuraRings from '../components/ui/AuraRings.jsx';
import { whyUs } from '../data/about.js';

/** Cards stack on top of each other as you scroll; earlier cards recede slightly. */
function StackCard({ item, index, total, progress }) {
  const reduce = useReducedMotion();
  const target = 1 - (total - index - 1) * 0.045;
  const scale = useTransform(progress, [index / total, 1], [1, target]);

  return (
    <div className="sticky" style={{ top: `calc(6.5rem + ${index * 1.1}rem)` }}>
      <motion.div
        style={reduce ? undefined : { scale, transformOrigin: 'top center' }}
        className="flex flex-col gap-5 border border-gold/40 bg-ivory p-8 shadow-[0_18px_40px_-24px_rgba(31,58,45,.35)] sm:flex-row sm:items-start sm:p-10"
      >
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-forest text-gold">
          <Icon name={item.icon} className="h-6 w-6" strokeWidth={1.4} />
        </span>
        <div>
          <h3 className="text-3xl">{item.title}</h3>
          <p className="mt-3 max-w-xl leading-relaxed text-ink/80">{item.text}</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function WhyUs() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.6', 'end end'] });

  return (
    <section id="why-us" className="section-y relative overflow-clip">
      <AuraRings className="pointer-events-none absolute -left-[20%] top-10 h-[700px] w-[700px] opacity-30" rings={5} />
      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              lines={['Why choose', 'Coral Energy', 'Solutions']}
              intro="Experience, variety and care, brought together for the health of mind, body and soul."
            />
          </div>
        </div>
        <div ref={listRef} className="space-y-6 pb-16 lg:col-span-7">
          {whyUs.map((item, i) => (
            <StackCard key={item.title} item={item} index={i} total={whyUs.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
