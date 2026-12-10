import { useState } from 'react';
import Icon from './Icon.jsx';

/** <img> that shows a flat, soft placeholder if the image cannot be loaded. */
export default function SmartImage({ src, alt, className = '', eager = false, fallbackIcon = 'Flower2', fallbackText }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div role="img" aria-label={alt} className={`flex flex-col items-center justify-center gap-3 bg-sage-light text-forest/60 ${className}`}>
        <Icon name={fallbackIcon} className="h-10 w-10" strokeWidth={1.2} />
        {fallbackText && <span className="px-4 text-center font-serif text-lg italic text-forest/70">{fallbackText}</span>}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
