/** The site's signature motif: concentric rings, like the aura described in the brochure. */
export default function AuraRings({ className = '', stroke = '#B8975A', rings = 7 }) {
  return (
    <svg viewBox="0 0 600 600" fill="none" className={className} aria-hidden="true">
      {Array.from({ length: rings }).map((_, i) => (
        <circle
          key={i}
          cx="300"
          cy="300"
          r={60 + i * 40}
          stroke={stroke}
          strokeWidth="1"
          opacity={0.75 - i * 0.09}
          strokeDasharray={i % 2 ? '2 7' : undefined}
          className="origin-center animate-breathe"
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      ))}
      <circle cx="300" cy="300" r="5" fill={stroke} />
    </svg>
  );
}
