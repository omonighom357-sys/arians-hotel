import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import type { GalleryItem } from "@/types/hotel";
import { useCallback, useEffect, useState } from "react";

interface GallerySectionProps {
  items: GalleryItem[];
}

interface LightboxState {
  index: number;
}

export function GallerySection({ items }: GallerySectionProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openLightbox = useCallback((index: number) => {
    setLightbox({ index });
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const goNext = useCallback(() => {
    setLightbox((lb) => (lb ? { index: (lb.index + 1) % items.length } : null));
  }, [items.length]);

  const goPrev = useCallback(() => {
    setLightbox((lb) =>
      lb ? { index: (lb.index - 1 + items.length) % items.length } : null,
    );
  }, [items.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [lightbox, closeLightbox, goNext, goPrev]);

  // Prevent body scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const currentItem = lightbox !== null ? items[lightbox.index] : null;

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-muted/20"
      data-ocid="gallery.section"
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-primary text-xs tracking-[0.3em] uppercase font-body">
            Visual Journey
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-foreground mt-3 mb-4">
            Photo Gallery
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </div>

        {/* Masonry-style grid: first item spans 2 cols */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[200px] sm:auto-rows-[220px]"
        >
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(i)}
              aria-label={`View ${item.caption} — ${item.alt}`}
              className={`group relative overflow-hidden rounded-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all duration-600 ${
                i === 0 ? "col-span-2 row-span-2" : ""
              } ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
              style={{ transitionDelay: `${i * 75}ms` }}
              data-ocid={`gallery.item.${i + 1}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading={i < 2 ? "eager" : "lazy"}
              />
              <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-foreground text-sm font-body font-medium">
                  {item.caption}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {currentItem && (
        <dialog
          className="fixed inset-0 z-50 bg-background/96 backdrop-blur-md flex items-center justify-center w-full h-full max-w-full max-h-full p-0 m-0 border-0"
          onClick={closeLightbox}
          onKeyDown={(e) => {
            if (e.key === "Escape") closeLightbox();
          }}
          aria-label={currentItem.caption}
          data-ocid="gallery.dialog"
          open
        >
          {/* Close */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close gallery"
            className="absolute top-4 right-4 p-2.5 rounded-full border border-border/40 text-foreground/60 hover:text-foreground hover:border-primary/60 transition-all duration-200 z-10"
            data-ocid="gallery.close_button"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 text-xs text-foreground/60 font-body tracking-widest">
            {(lightbox?.index ?? 0) + 1} / {items.length}
          </div>

          {/* Prev arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 p-3 rounded-full border border-border/40 text-foreground/60 hover:text-primary hover:border-primary/60 transition-all duration-200 z-10"
            data-ocid="gallery.prev_button"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Image */}
          <img
            src={currentItem.src}
            alt={currentItem.alt}
            key={lightbox?.index}
            className="max-w-[88vw] max-h-[80vh] object-contain rounded-lg shadow-2xl fade-in"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          />

          {/* Next arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 p-3 rounded-full border border-border/40 text-foreground/60 hover:text-primary hover:border-primary/60 transition-all duration-200 z-10"
            data-ocid="gallery.next_button"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Caption */}
          <div className="absolute bottom-6 left-0 right-0 text-center">
            <p className="text-sm text-foreground/60 font-body">
              {currentItem.caption}
            </p>
          </div>
        </dialog>
      )}
    </section>
  );
}
