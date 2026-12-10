import { useState } from 'react';
import Icon from './Icon.jsx';

/**
 * Image with a graceful fallback: if the URL fails, a soft green placeholder
 * is shown instead of a broken-image icon.
 */
export default function Img({ src, alt, className = '', eager = false, fallbackIcon = 'Flower2', fallbackText, style }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={style}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-sage/40 via-sand to-cream text-moss/70 ${className}`}
      >
        {fallbackIcon && <Icon name={fallbackIcon} className="h-10 w-10" strokeWidth={1} />}
        {fallbackText && <span className="px-4 text-center font-display text-lg italic text-forest/70">{fallbackText}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      // slight desaturation + warmth keeps photos from different sources visually consistent
      className={`saturate-[.85] sepia-[.12] ${className}`}
    />
  );
}
