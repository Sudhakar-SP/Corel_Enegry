import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, X } from 'lucide-react';
import Button from '../common/Button.jsx';
import Icon from '../common/Icon.jsx';
import SmartImage from '../common/SmartImage.jsx';
import { categories } from '../../data/therapies.js';
import { therapyImages } from '../../data/images.js';
import { site } from '../../data/site.js';
import { goToSection } from '../../lib.js';
import useBodyLock from '../../hooks/useBodyLock.js';

export default function TherapyModal({ therapy, onClose }) {
  const closeRef = useRef(null);
  useBodyLock(true);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const jump = (id) => (e) => {
    e.preventDefault();
    onClose();
    goToSection(id);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute inset-0 bg-forest/60" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="therapy-title"
        className="relative grid max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-lg bg-white shadow-xl sm:rounded-lg md:grid-cols-5"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white text-forest shadow transition-colors duration-200 hover:bg-beige"
        >
          <X className="h-5 w-5" />
        </button>

        <SmartImage
          src={therapyImages[therapy.id]}
          alt={therapy.name}
          fallbackIcon={therapy.icon}
          className="h-48 w-full object-cover md:col-span-2 md:h-full md:min-h-[380px]"
        />

        <div className="p-6 sm:p-9 md:col-span-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-bronze">
            <Icon name={therapy.icon} className="h-5 w-5" strokeWidth={1.6} />
            {categories.find((c) => c.id === therapy.category)?.label}
          </p>
          <h3 id="therapy-title" className="mt-2 text-3xl sm:text-4xl">{therapy.name}</h3>
          <span aria-hidden="true" className="mt-4 block h-0.5 w-12 bg-gold" />

          <div className="mt-5 space-y-4 leading-relaxed text-ink/85">
            {therapy.details.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
          </div>

          {therapy.points && (
            <ul className="mt-5 space-y-2">
              {therapy.points.map((p) => (
                <li key={p} className="flex gap-3 text-ink/85">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          )}

          {therapy.note && <p className="mt-5 border-l-2 border-gold pl-4 text-sm italic text-ink/70">{therapy.note}</p>}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#contact" onClick={jump('contact')}>
              Book a session <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href={`tel:${site.phones[0].tel}`} variant="outline">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call now
            </Button>
            {therapy.link && (
              <Button href={`#${therapy.link.target}`} variant="outline" onClick={jump(therapy.link.target)}>
                {therapy.link.label}
              </Button>
            )}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-ink/55">{site.disclaimer}</p>
        </div>
      </div>
    </motion.div>
  );
}
