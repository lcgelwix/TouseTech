import Image from 'next/image';
import { photos, type PhotoName } from '../lib/photos';

/** Fills its parent, which needs a size and position: relative. */
export default function Photo({
  name,
  sizes,
  priority = false,
  decorative = false,
  className,
}: {
  name: PhotoName;
  sizes: string;
  priority?: boolean;
  decorative?: boolean;
  className?: string;
}) {
  const p = photos[name];
  return (
    <Image
      src={p.src}
      alt={decorative ? '' : p.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      style={{ objectFit: 'cover' }}
    />
  );
}
