import Image from 'next/image';
import Placeholder from './Placeholder';

/**
 * Image with a designed blueprint fallback.
 * The parent controls the size (use an aspect-ratio class or explicit height).
 */
export default function Media({
  src,
  alt = '',
  category,
  label,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = '',
}) {
  return (
    <div className={`media ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="media__img" />
      ) : (
        <Placeholder category={category} label={label} />
      )}
    </div>
  );
}
