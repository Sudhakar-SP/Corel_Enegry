import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import SectionTitle from '../components/common/SectionTitle.jsx';
import TherapyCard from '../components/therapies/TherapyCard.jsx';
import TherapyModal from '../components/therapies/TherapyModal.jsx';
import { categories, therapies } from '../data/therapies.js';

export default function Therapies() {
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(null);
  const visible = useMemo(
    () => (category === 'all' ? therapies : therapies.filter((t) => t.category === category)),
    [category]
  );

  return (
    <section id="therapies" className="section bg-beige/60">
      <div className="container-page">
        <SectionTitle
          title="Our Healing Therapies"
          intro={`${therapies.length} practices across energy healing, sound, mind, body and natural remedies. Choose any therapy to read more.`}
        />

        <div className="mt-10 flex flex-wrap gap-2.5" role="group" aria-label="Filter therapies by type">
          {categories.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c.id)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? 'border-forest bg-forest text-white'
                    : 'border-forest/25 bg-white text-forest hover:border-forest'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-ink/60" aria-live="polite">
          Showing {visible.length} of {therapies.length} therapies
        </p>

        <div key={category} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((t) => (
            <TherapyCard key={t.id} therapy={t} onOpen={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <TherapyModal key={selected.id} therapy={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
