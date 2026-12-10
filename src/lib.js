export const whatsappLink = (number, text) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

/** Smoothly scroll to a section id (used when a modal has to close first). */
export function goToSection(id) {
  setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}
