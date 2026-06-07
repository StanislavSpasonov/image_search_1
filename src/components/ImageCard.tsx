import { Eye, Heart } from 'lucide-react';

import type { PixabayImage } from '../types/pixabay';

interface ImageCardProps {
  image: PixabayImage;
}

export function ImageCard({ image }: ImageCardProps) {
  return (
    <article className="image-card">
      <a href={image.pageURL} target="_blank" rel="noreferrer">
        <img src={image.webformatURL} alt={image.tags} loading="lazy" />
      </a>
      <div className="image-card__body">
        <p className="image-card__tags">{image.tags}</p>
        <div className="image-card__meta">
          <span>{image.user}</span>
          <span aria-label={`Лайков: ${image.likes}`}>
            <Heart aria-hidden="true" size={15} />
            {image.likes.toLocaleString('ru-RU')}
          </span>
          <span aria-label={`Просмотров: ${image.views}`}>
            <Eye aria-hidden="true" size={15} />
            {image.views.toLocaleString('ru-RU')}
          </span>
        </div>
      </div>
    </article>
  );
}
