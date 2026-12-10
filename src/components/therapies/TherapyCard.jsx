import { Plus } from 'lucide-react';
import FadeIn from '../common/FadeIn.jsx';
import Icon from '../common/Icon.jsx';
import SmartImage from '../common/SmartImage.jsx';
import { therapyImages } from '../../data/images.js';

export default function TherapyCard({ therapy, onOpen }) {
  return (
    <FadeIn as="article" className="h-full">
      <div className="group flex h-full flex-col overflow-hidden rounded-md border border-forest/10 bg-white transition-all duration-200 hover:border-gold hover:shadow-md">
        <SmartImage
          src={therapyImages[therapy.id]}
          alt={`${therapy.name}: ${therapy.short}`}
          fallbackIcon={therapy.icon}
          className="aspect-[4/3] w-full object-cover"
        />
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage-light text-forest">
              <Icon name={therapy.icon} className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </span>
            <h3 className="text-2xl leading-tight">{therapy.name}</h3>
          </div>
          <p className="mt-4 line-clamp-3 flex-1 text-[0.95rem] leading-relaxed text-ink/75">{therapy.short}</p>
          <button
            type="button"
            onClick={() => onOpen(therapy)}
            aria-label={`Learn more about ${therapy.name}`}
            className="mt-5 inline-flex w-fit items-center gap-2 border-b-2 border-gold pb-0.5 text-sm font-semibold text-forest transition-colors duration-200 hover:text-bronze"
          >
            Learn more <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </FadeIn>
  );
}
