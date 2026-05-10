import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import type { Testimonial } from "@/types/hotel";
import { useCallback, useEffect, useRef, useState } from "react";

interface TestimonialsSectionProps {
  items: Testimonial[];
}

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"] as const;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {STAR_KEYS.map((key, i) => (
        <svg
          key={key}
          className={`w-4 h-4 ${i < rating ? "text-primary" : "text-border"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection({ items }: TestimonialsSectionProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const containerRef = useRef<HTMLDivElement>(null);

  const next = useCallback(
    () => setActive((a) => (a + 1) % items.length),
    [items.length],
  );
  const prev = useCallback(
    () => setActive((a) => (a - 1 + items.length) % items.length),
    [items.length],
  );

  // Auto-rotate every 5 seconds, pause on hover
  useEffect(() => {
    if (!isVisible || paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isVisible, paused, next]);

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 bg-background"
      data-ocid="testimonials.section"
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-primary text-xs tracking-[0.3em] uppercase font-body">
            Guest Voices
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-foreground mt-3 mb-4">
            What Our Guests Say
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </div>

        {/* Carousel */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`max-w-3xl mx-auto transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div
            ref={containerRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative bg-card border border-border/50 rounded-2xl p-8 sm:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
          >
            {/* Large decorative quote */}
            <div
              className="text-primary/15 font-display text-9xl leading-none absolute top-2 left-6 select-none pointer-events-none"
              aria-hidden="true"
            >
              &ldquo;
            </div>

            {/* Testimonial content */}
            <div className="relative">
              <div className="mb-5">
                <StarRating rating={items[active].rating} />
              </div>
              <blockquote
                key={items[active].id}
                className="font-body text-base sm:text-lg text-foreground/90 leading-relaxed italic mb-8 fade-in"
              >
                &ldquo;{items[active].review}&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <span className="font-display text-primary text-lg">
                    {items[active].name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-body font-semibold text-foreground text-sm">
                    {items[active].name}
                  </p>
                  <p className="text-xs text-muted-foreground font-body">
                    {items[active].role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="p-3 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
              data-ocid="testimonials.prev_button"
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

            {/* Dot navigation */}
            <div
              className="flex gap-2"
              role="tablist"
              aria-label="Testimonials navigation"
            >
              {items.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Show testimonial ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === active
                      ? "w-8 h-2 bg-primary"
                      : "w-2 h-2 bg-border hover:bg-primary/50"
                  }`}
                  data-ocid={`testimonials.dot.${i + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="p-3 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
              data-ocid="testimonials.next_button"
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
          </div>
        </div>
      </div>
    </section>
  );
}
