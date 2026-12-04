"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./gallery.module.css";
import type { ResponsivePhoto } from "@/lib/responsive-images";

type GalleryLightboxProps = {
  photos: (ResponsivePhoto & { file: string })[];
};

function getAlt(file: string, index: number) {
  return file === "bismil.jpeg"
    ? "Bismil at Manfest-Varchasva"
    : `Manfest-Varchasva gallery moment ${index + 1}`;
}

export function GalleryLightbox({ photos }: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxStageRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null;

  const showPrevious = () => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + photos.length) % photos.length;
    });
  };

  const showNext = () => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % photos.length;
    });
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();

      if (event.key === "Tab" && lightboxStageRef.current) {
        const focusable = Array.from(
          lightboxStageRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;

    const delta = event.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(delta) < 55) return;
    if (delta > 0) showPrevious();
    else showNext();
  };

  return (
    <>
      <div className={`page-shell ${styles.galleryGrid}`}>
        {photos.map(({ file, ...image }, index) => (
          <figure className={styles.galleryItem} key={file} data-b6-trigger>
            <button
              type="button"
              className={styles.galleryButton}
              aria-label={`Open image ${index + 1} of ${photos.length}`}
              onClick={() => setActiveIndex(index)}
            >
              <span className="b6-gallery-photo-layer" data-b6-parallax={index < 6 ? "gallery" : undefined}>
                <img
                  {...image}
                  sizes="(max-width: 560px) calc(100vw - 40px), (max-width: 900px) calc((100vw - 54px) / 2), (max-width: 1220px) calc((100vw - 72px) / 3), 383px"
                  alt={getAlt(file, index)}
                  loading={index < 3 ? "eager" : "lazy"}
                  fetchPriority={index < 3 ? "high" : "auto"}
                  decoding="async"
                />
              </span>
              <span className={styles.zoomHint} aria-hidden="true">View</span>
            </button>
          </figure>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery image ${activeIndex + 1} of ${photos.length}`}
          onClick={() => setActiveIndex(null)}
        >
          <div
            ref={lightboxStageRef}
            className={styles.lightboxStage}
            onClick={(event) => event.stopPropagation()}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.lightboxClose}
              aria-label="Close gallery image"
              onClick={() => setActiveIndex(null)}
            >
              ×
            </button>

            <button
              type="button"
              className={`${styles.lightboxArrow} ${styles.lightboxPrevious}`}
              aria-label="Previous image"
              onClick={showPrevious}
            >
              ‹
            </button>

            <img
              className={styles.lightboxImage}
              src={photos[activeIndex].src}
              width={photos[activeIndex].width}
              height={photos[activeIndex].height}
              alt={getAlt(photos[activeIndex].file, activeIndex)}
              draggable={false}
            />

            <button
              type="button"
              className={`${styles.lightboxArrow} ${styles.lightboxNext}`}
              aria-label="Next image"
              onClick={showNext}
            >
              ›
            </button>

            <div className={styles.lightboxFooter}>
              <span>{activeIndex + 1} / {photos.length}</span>
              <span className={styles.lightboxSwipeHint}>Swipe or use arrow keys</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
