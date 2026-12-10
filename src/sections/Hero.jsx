import { ArrowRight, Award, BookOpen, Flower2, Sparkles } from 'lucide-react';
import Button from '../components/common/Button.jsx';
import FadeIn from '../components/common/FadeIn.jsx';
import SmartImage from '../components/common/SmartImage.jsx';
import { images } from '../data/images.js';
import { site } from '../data/site.js';

const highlights = [
  { icon: Award, text: 'MBA, MD (Acu.), PhD' },
  { icon: Flower2, text: 'Certified Reiki master' },
  { icon: Sparkles, text: '22 healing therapies' },
  { icon: BookOpen, text: 'Reiki classes on-class & online' },
];

export default function Hero() {
  return (
    <section id="home" className="bg-cream">
      <div className="container-page grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <FadeIn>
          <p className="font-serif text-lg italic text-bronze">{site.tagline}</p>
          <h1 className="mt-4 text-5xl leading-[1.08] sm:text-6xl">{site.name}</h1>
          <p className="mt-5 font-serif text-2xl leading-snug text-forest/90 sm:text-[1.7rem]">
            A gentle path to holistic wellness and inner healing.
          </p>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/75">
            Guided by Dr. K M Shri Niraimathi, Coral Energy Solutions brings together Reiki, Pranic Healing,
            acupuncture, sound and crystal healing and many more practices for the health of mind, body and soul.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#therapies" variant="primary">
              Explore our therapies <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="#contact" variant="outline">Contact us</Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          {/* static gold frame offset behind the photo */}
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 h-full w-full rounded-md border border-gold" />
            <SmartImage
              src={images.hero}
              alt="A person meditating in a calm, natural setting"
              eager
              className="relative aspect-[4/3] w-full rounded-md object-cover sm:aspect-[5/4]"
            />
          </div>
        </FadeIn>
      </div>

      <div className="border-t border-gold/30 bg-white">
        <ul className="container-page grid grid-cols-1 gap-x-8 gap-y-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-[0.95rem] font-semibold text-forest">
              <Icon className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" strokeWidth={1.6} />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
