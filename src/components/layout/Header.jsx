import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { navLinks, site } from '../../data/site.js';
import useActiveSection from '../../hooks/useActiveSection.js';

const ids = navLinks.map((l) => l.id);

export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-white/95 backdrop-blur">
      <nav className="container-page flex h-[4.5rem] items-center justify-between" aria-label="Main navigation">
        <a href="#home" className="flex items-baseline gap-2" aria-label={`${site.name} home`}>
          <span className="font-serif text-xl font-semibold text-forest sm:text-2xl">{site.name}</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`border-b-2 py-1.5 text-[0.95rem] font-semibold transition-colors duration-200 ${
                  active === l.id ? 'border-gold text-forest' : 'border-transparent text-ink/70 hover:text-forest'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`tel:${site.phones[0].tel}`}
              className="inline-flex items-center gap-2 rounded-md bg-forest px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#2b5240]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" /> Call now
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center rounded-md text-forest hover:bg-beige/60 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="absolute inset-x-0 top-full max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-forest/10 bg-white shadow-lg lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="container-page py-3">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === l.id ? 'true' : undefined}
                    className={`block border-b border-forest/10 py-4 text-lg font-semibold ${
                      active === l.id ? 'text-bronze' : 'text-forest'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="py-5">
                <a
                  href={`tel:${site.phones[0].tel}`}
                  className="flex items-center justify-center gap-2 rounded-md bg-forest px-6 py-3.5 font-semibold text-white"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" /> Call {site.phones[0].label}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
