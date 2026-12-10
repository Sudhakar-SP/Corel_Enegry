import FadeIn from '../components/common/FadeIn.jsx';
import Icon from '../components/common/Icon.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import { whyUs } from '../data/about.js';

export default function WhyChoose() {
  return (
    <section id="why-us" className="section bg-cream">
      <div className="container-page">
        <SectionTitle
          title="Why Choose Us"
          intro="Experience, variety and care, brought together for the health of mind, body and soul."
          align="center"
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {whyUs.map((item, i) => (
            <FadeIn as="li" key={item.title} delay={(i % 3) * 0.08} className={`lg:col-span-2 ${i === 3 ? 'lg:col-start-2' : ''}`}>
              <div className="h-full rounded-md border border-forest/10 bg-white p-7 transition-all duration-200 hover:border-gold hover:shadow-md">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-sage-light text-forest">
                  <Icon name={item.icon} className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-2xl">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/75">{item.text}</p>
              </div>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
