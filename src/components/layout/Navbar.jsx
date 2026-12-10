import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import { navLinks, site } from '../../data/site.js';
import { ease, scrollToId } from '../../lib.js';

const sectionIds = navLinks.filter((l) => l.id !== 'home').map((l) => l.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  // Track scroll position: solid background + active link
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 40);
      const mark = window.innerHeight * 0.4;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mark) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Lock page scroll and close with Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = useCallback((id) => {
    setOpen(false);
    // wait a tick so the scroll lock is released before scrolling
    setTimeout(() => scrollToId(id), 60);
  }, []);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid ? 'bg-cream/90 shadow-[0_1px_0_rgba(31,58,45,.08)] backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <nav
          className={`container-x flex items-center justify-between transition-all duration-500 ${
            scrolled ? 'h-16' : 'h-20'
          } ${solid ? 'text-forest' : 'text-ivory'}`}
          aria-label="Main"
        >
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); go('home'); }}
            className="flex items-center gap-3"
            aria-label={`${site.name} - home`}
          >
            <Logo className={`h-9 w-9 ${solid ? 'text-gold' : 'text-ivory'}`} />
            <span className="font-display text-xl font-medium leading-none sm:text-2xl">{site.name}</span>
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => { e.preventDefault(); go(l.id); }}
                  aria-current={active === l.id ? 'true' : undefined}
                  className="group relative py-2 text-[0.95rem] font-medium tracking-wide"
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ${
                      active === l.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              </li>
            ))}
            <li>
              <a
                href={`tel:${site.phones[0].tel}`}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium transition-colors duration-300 ${
                  solid
                    ? 'border-forest/30 hover:bg-forest hover:text-ivory'
                    : 'border-ivory/50 hover:bg-ivory hover:text-forest'
                }`}
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> Call now
              </a>
            </li>
          </ul>

          <button
            type="button"
            className="-mr-2 grid h-11 w-11 place-items-center lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-center bg-cream px-8 pb-10 pt-24 lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.7, ease }}
          >
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease }}
                >
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => { e.preventDefault(); go(l.id); }}
                    className={`block border-b border-forest/10 py-4 font-display text-4xl ${
                      active === l.id ? 'text-bronze' : 'text-forest'
                    }`}
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href={`tel:${site.phones[0].tel}`}
              className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 font-medium text-ivory"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <Phone className="h-5 w-5" aria-hidden="true" /> Call {site.phones[0].label}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
