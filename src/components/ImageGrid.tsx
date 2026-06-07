import type { RefObject } from 'react';

import type { PixabayImage } from '../types/pixabay';
import { ImageCard } from './ImageCard';

interface ImageGridProps {
  images: PixabayImage[];
  sentinelRef: RefObject<HTMLDivElement | null>;
}

export function ImageGrid({ images, sentinelRef }: ImageGridProps) {
  return (
    <>
      <section className="image-grid" aria-label="Результаты поиска">
        {images.map((image) => (
          <ImageCard image={image} key={image.id} />
        ))}
      </section>
      <div className="scroll-sentinel" ref={sentinelRef} aria-hidden="true" />
    </>
  );
}
