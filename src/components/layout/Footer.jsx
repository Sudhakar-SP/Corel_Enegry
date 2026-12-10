import { Mail, MapPin, Phone } from 'lucide-react';
import { navLinks, site } from '../../data/site.js';

export default function Footer() {
  return (
    <footer className="bg-forest text-white/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-2xl text-white">{site.name}</p>
          <p className="mt-2 font-serif italic text-gold">{site.tagline}</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{site.disclaimer}</p>
        </div>

        <nav className="md:col-span-3" aria-label="Footer">
          <h2 className="font-serif text-lg !text-white">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="transition-colors duration-200 hover:text-gold">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-serif text-lg !text-white">Get in touch</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />{site.address}</li>
            {site.phones.map((p) => (
              <li key={p.tel} className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`tel:${p.tel}`} className="hover:text-gold">{p.label}</a>
              </li>
            ))}
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-gold">{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
