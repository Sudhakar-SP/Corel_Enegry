import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { site } from '../../data/site.js';
import { whatsappLink } from '../../lib.js';

/** WhatsApp + call shortcuts that appear after the visitor scrolls past the hero. */
export default function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed bottom-5 right-5 z-40 flex flex-col gap-3"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4 }}
        >
          <a
            href={`tel:${site.phones[0].tel}`}
            aria-label="Call Coral Energy Solutions"
            className="grid h-12 w-12 place-items-center rounded-full bg-forest text-ivory shadow-lg transition-transform hover:scale-105"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={whatsappLink(site.whatsappNumber, 'Hello, I would like to know more about your healing therapies.')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="grid h-12 w-12 place-items-center rounded-full bg-[#1f7a4d] text-white shadow-lg transition-transform hover:scale-105"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
