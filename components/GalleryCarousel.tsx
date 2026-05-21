"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

export type GalleryImage = {
  src: string;
  alt: string;
};

type GalleryCarouselProps = {
  images: readonly GalleryImage[];
};

export function GalleryCarousel({ images }: GalleryCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const activeImage = images[activeIndex];

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => (current === 0 ? images.length - 1 : current - 1));
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (isLightboxOpen || images.length < 2) {
      return undefined;
    }

    const interval = window.setInterval(showNext, 5000);

    return () => window.clearInterval(interval);
  }, [images.length, isLightboxOpen, showNext]);

  useEffect(() => {
    if (!isLightboxOpen) {
      return undefined;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, showNext, showPrevious]);

  if (!activeImage) {
    return null;
  }

  return (
    <div className="galleryCarousel">
      <div className="carouselStage">
        <button
          aria-label="Otevřít fotografii"
          className="carouselPhotoButton"
          onClick={() => setIsLightboxOpen(true)}
          type="button"
        >
          <Image
            alt={activeImage.alt}
            className="carouselImage"
            fill
            priority
            sizes="(max-width: 820px) 100vw, 1120px"
            src={activeImage.src}
          />
          <span className="openPhotoIcon" aria-hidden="true">
            <Maximize2 size={18} />
          </span>
        </button>

        <button
          aria-label="Předchozí fotografie"
          className="carouselNav previous"
          onClick={showPrevious}
          type="button"
        >
          <ChevronLeft aria-hidden="true" size={24} />
        </button>
        <button
          aria-label="Další fotografie"
          className="carouselNav next"
          onClick={showNext}
          type="button"
        >
          <ChevronRight aria-hidden="true" size={24} />
        </button>
      </div>

      <div className="carouselFooter">
        <span className="carouselCounter">
          {String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </span>
        <div className="carouselDots" aria-label="Výběr fotografie">
          {images.map((image, index) => (
            <button
              aria-label={`Zobrazit fotografii ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className="carouselDot"
              key={image.src}
              onClick={() => setActiveIndex(index)}
              type="button"
            />
          ))}
        </div>
      </div>

      {isLightboxOpen ? (
        <div
          aria-label="Fotografie"
          aria-modal="true"
          className="lightbox"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsLightboxOpen(false);
            }
          }}
          role="dialog"
        >
          <button
            aria-label="Zavřít fotografii"
            className="lightboxClose"
            onClick={() => setIsLightboxOpen(false)}
            type="button"
          >
            <X aria-hidden="true" size={24} />
          </button>
          <button
            aria-label="Předchozí fotografie"
            className="lightboxNav previous"
            onClick={showPrevious}
            type="button"
          >
            <ChevronLeft aria-hidden="true" size={30} />
          </button>
          <figure className="lightboxFigure">
            <Image
              alt={activeImage.alt}
              className="lightboxImage"
              fill
              sizes="100vw"
              src={activeImage.src}
            />
            <figcaption>
              {String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </figcaption>
          </figure>
          <button
            aria-label="Další fotografie"
            className="lightboxNav next"
            onClick={showNext}
            type="button"
          >
            <ChevronRight aria-hidden="true" size={30} />
          </button>
        </div>
      ) : null}
    </div>
  );
}
