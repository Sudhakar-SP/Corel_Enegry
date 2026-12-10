import FadeIn from '../components/common/FadeIn.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import SmartImage from '../components/common/SmartImage.jsx';
import { doctor } from '../data/about.js';
import { images } from '../data/images.js';

export default function About() {
  return (
    <section id="about" className="section bg-white">
      <div className="container-page">
        <SectionTitle title="About Us" />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Profile card */}
          <FadeIn className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="relative">
                <div aria-hidden="true" className="absolute -bottom-3 -right-3 h-full w-full rounded-md border border-gold" />
                <SmartImage
                  src={images.doctor}
                  alt={`Portrait of ${doctor.name}`}
                  fallbackIcon="Flower2"
                  fallbackText={doctor.name}
                  className="relative aspect-[4/5] w-full rounded-md object-cover"
                />
              </div>
              <h3 className="mt-8 text-3xl">{doctor.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Qualifications">
                {doctor.qualifications.map((q) => (
                  <li key={q} className="rounded-md border border-gold bg-cream px-3.5 py-1 font-serif text-lg text-forest">
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Story */}
          <div className="lg:col-span-8">
            <FadeIn className="space-y-5 text-lg leading-relaxed text-ink/85">
              {doctor.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </FadeIn>

            <FadeIn className="mt-12">
              <h3 className="text-2xl sm:text-3xl">Experience and healing practices</h3>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {Object.entries(doctor.practices).map(([group, list]) => (
                  <div key={group} className="rounded-md border border-forest/10 bg-cream p-6">
                    <h4 className="text-xl">{group}</h4>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {list.map((item) => (
                        <li key={item} className="rounded-full bg-white px-3 py-1 text-sm text-forest ring-1 ring-forest/10">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn className="mt-12 grid gap-6 sm:grid-cols-2">
              <div className="border-l-4 border-gold bg-sage-light p-7">
                <h3 className="text-2xl">Mission</h3>
                <p className="mt-3 leading-relaxed text-ink/85">{doctor.mission}</p>
              </div>
              <div className="border-l-4 border-gold bg-beige p-7">
                <h3 className="text-2xl">Vision</h3>
                <p className="mt-3 leading-relaxed text-ink/85">{doctor.vision}</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
