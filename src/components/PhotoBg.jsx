import { useState } from 'react';

/**
 * Real photo slot. Drop the file into /public/assets/photos/ and it fades in.
 * If the file is missing the image stays invisible and the SVG/placeholder shows.
 */
export default function PhotoBg({ name, opacity = 0.4, className = '', alt = '' }) {
  const [ok, setOk] = useState(false);
  return (
    <img
      src={`/assets/photos/${name}`}
      alt={alt}
      aria-hidden={alt ? undefined : 'true'}
      loading="lazy"
      decoding="async"
      onLoad={(e) => setOk(e.currentTarget.naturalWidth > 0)}
      onError={() => setOk(false)}
      style={{ opacity: ok ? opacity : 0 }}
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${className}`}
    />
  );
}
