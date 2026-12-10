import { MessageCircle } from 'lucide-react';
import { site } from '../../data/site.js';
import { whatsappLink } from '../../lib.js';

/** Small fixed WhatsApp shortcut, always visible. */
export default function WhatsAppFab() {
  return (
    <a
      href={whatsappLink(site.whatsappNumber, site.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#1f7a4d] text-white shadow-md transition-colors duration-200 hover:bg-[#186540]"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
    </a>
  );
}
