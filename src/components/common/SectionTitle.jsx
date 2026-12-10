import FadeIn from './FadeIn.jsx';

export default function SectionTitle({ title, intro, align = 'left', light = false }) {
  const center = align === 'center';
  return (
    <FadeIn className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <h2 className={`text-3xl sm:text-4xl lg:text-[2.7rem] lg:leading-tight ${light ? '!text-white' : ''}`}>{title}</h2>
      <span aria-hidden="true" className={`mt-5 block h-0.5 w-14 bg-gold ${center ? 'mx-auto' : ''}`} />
      {intro && <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-white/80' : 'text-ink/75'}`}>{intro}</p>}
    </FadeIn>
  );
}
