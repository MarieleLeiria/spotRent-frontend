import { useState } from "react";
import type { Place } from "@/features/places/types/place.types";

type ImageCarouselProps = {
  images: Place["images"];
  alt: string;
  capacity?: number;
};

export function ImageCarousel({ images, alt, capacity }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (!images || images.length === 0) {
    return (
      <div className="image-carousel">
        <div className="image-carousel__placeholder">Sem imagens</div>
      </div>
    );
  }

  const currentImage = images[currentIndex];
  const hasMultipleImages = images.length > 1;

  return (
    <div className="image-carousel">
      <div className="image-carousel__wrapper">
        <div className="image-carousel__container">
          <img
            src={currentImage.url}
            alt={alt}
            className="image-carousel__image"
          />
        </div>

        {capacity !== undefined && (
          <span className="image-carousel__capacity">
            Total de pessoas {capacity}
          </span>
        )}

        {hasMultipleImages && (
          <div className="image-carousel__counter">
            {currentIndex + 1}/{images.length}
          </div>
        )}

        <button
          className="image-carousel__button image-carousel__button--prev"
          onClick={goToPrevious}
          aria-label="Imagem anterior"
          disabled={!hasMultipleImages}
          style={{ display: hasMultipleImages ? "flex" : "none" }}
        >
          ←
        </button>
        <button
          className="image-carousel__button image-carousel__button--next"
          onClick={goToNext}
          aria-label="Próxima imagem"
          disabled={!hasMultipleImages}
          style={{ display: hasMultipleImages ? "flex" : "none" }}
        >
          →
        </button>
      </div>
    </div>
  );
}
