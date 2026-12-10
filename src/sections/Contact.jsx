import { Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Button from '../components/common/Button.jsx';
import FadeIn from '../components/common/FadeIn.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import MapEmbed from '../components/contact/MapEmbed.jsx';
import { site } from '../data/site.js';
import { whatsappLink } from '../lib.js';

function Row({ icon: Icon, label, children }) {
  return (
    <li className="flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sage-light text-forest">
        <Icon className="h-5 w-5" aria-hidden="true" strokeWidth={1.6} />
      </span>
      <div>
        <p className="text-sm font-semibold text-bronze">{label}</p>
        <div className="mt-0.5 text-lg text-forest">{children}</div>
      </div>
    </li>
  );
}

export default function Contact() {
  const link = 'underline-offset-4 hover:underline';
  return (
    <section id="contact" className="section bg-white">
      <div className="container-page">
        <SectionTitle
          title="Contact Us"
          intro="Call, message or visit us in Chengalpattu. We are glad to help you choose the right therapy or Reiki class."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <ul className="space-y-6">
              <Row icon={MapPin} label="Address">
                <address className="not-italic">{site.address}</address>
              </Row>
              <Row icon={Phone} label="Phone">
                <div className="flex flex-col">
                  {site.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className={link}>{p.label}</a>
                  ))}
                </div>
              </Row>
              <Row icon={Mail} label="Email">
                <a href={`mailto:${site.email}`} className={`${link} break-all`}>{site.email}</a>
              </Row>
              <Row icon={Globe} label="Website">
                <a href={site.websiteUrl} target="_blank" rel="noopener noreferrer" className={link}>{site.website}</a>
              </Row>
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button href={`tel:${site.phones[0].tel}`}>
                <Phone className="h-4 w-4" aria-hidden="true" /> Call now
              </Button>
              <Button
                href={whatsappLink(site.whatsappNumber, site.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
              </Button>
              <Button href={`mailto:${site.email}`} variant="outline">
                <Mail className="h-4 w-4" aria-hidden="true" /> Email us
              </Button>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-7" delay={0.1}>
            <ContactForm />
          </FadeIn>
        </div>

        <FadeIn className="mt-14">
          <MapEmbed />
        </FadeIn>
      </div>
    </section>
  );
}
