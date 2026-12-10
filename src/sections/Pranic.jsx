import { ArrowRight } from 'lucide-react';
import Button from '../components/common/Button.jsx';
import FadeIn from '../components/common/FadeIn.jsx';
import Icon from '../components/common/Icon.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import SmartImage from '../components/common/SmartImage.jsx';
import { pranic } from '../data/pranic.js';
import { images } from '../data/images.js';

export default function Pranic() {
  return (
    <section id="pranic" className="section bg-forest text-white">
      <div className="container-page">
        <SectionTitle title={pranic.title} light />

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <FadeIn className="lg:col-span-5">
            <SmartImage
              src={images.pranic}
              alt="A calm figure practising meditation at sunrise"
              className="aspect-[4/3] w-full rounded-md object-cover"
            />
            <p className="mt-7 text-lg leading-relaxed text-white/90">{pranic.text}</p>
            <p className="mt-4 text-sm italic text-white/60">{pranic.note}</p>
            <div className="mt-7">
              <Button href="#contact" variant="gold">
                Ask about Pranic Healing <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-7" delay={0.1}>
            <h3 className="text-2xl !text-gold sm:text-3xl">{pranic.advantagesTitle}</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {pranic.advantages.map((a) => (
                <li
                  key={a.label}
                  className="flex items-center gap-4 rounded-md border border-white/15 bg-white/5 p-4 transition-colors duration-200 hover:border-gold"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                    <Icon name={a.icon} className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <span className="font-semibold">{a.label}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
