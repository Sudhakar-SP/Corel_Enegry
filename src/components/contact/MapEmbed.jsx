import { ExternalLink } from 'lucide-react';
import { site } from '../../data/site.js';

const query = encodeURIComponent(site.address.replace(/\.$/, ''));
const embedUrl = `https://www.google.com/maps?q=${query}&output=embed`;
const openUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

export default function MapEmbed() {
  return (
    <div>
      <div className="overflow-hidden rounded-md border border-forest/15">
        <iframe
          title="Map showing the Coral Energy Solutions address in Chengalpattu"
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block h-[320px] w-full border-0 sm:h-[400px]"
        />
      </div>
      <a
        href={openUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-bronze"
      >
        Open in Google Maps <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
