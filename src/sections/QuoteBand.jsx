import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Img from '../components/ui/Img.jsx';
import { images } from '../data/images.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * Cinematic full-screen moment (GSAP ScrollTrigger): the section pins in place while the photo
 * zooms in, a veil deepens, and the two lines from the brochure cover appear one after another.
 */
export default function QuoteBand() {
  const root = useRef(null);
  const bg = useRef(null);
  const veil = useRef(null);
  const line1 = useRef(null);
  const line2 = useRef(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      gsap.set([line1.current, line2.current], { opacity: 1, y: 0 });
      return undefined;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=110%',
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.fromTo(bg.current, { scale: 1.02 }, { scale: 1.35 }, 0)
        .fromTo(veil.current, { opacity: 0.2 }, { opacity: 0.6 }, 0)
        .fromTo(line1.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.4 }, 0.1)
        .fromTo(line2.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.4 }, 0.45);
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] min-h-[560px] overflow-hidden bg-forest text-ivory" aria-label="Love your life">
      <div ref={bg} className="absolute inset-0 will-change-transform">
        <Img src={images.quote} alt="Mist drifting through a quiet forest" className="h-full w-full object-cover" fallbackIcon="Leaf" />
      </div>
      <div ref={veil} className="absolute inset-0 bg-forest" aria-hidden="true" />
      <div className="container-x relative flex h-full flex-col items-center justify-center text-center">
        <p ref={line1} className="font-display text-6xl italic text-gold opacity-0 sm:text-8xl">
          Love your life
        </p>
        <p ref={line2} className="mt-6 max-w-2xl font-display text-3xl leading-snug text-ivory opacity-0 sm:text-5xl">
          Let peace and tranquility guide you
        </p>
      </div>
    </section>
  );
}
