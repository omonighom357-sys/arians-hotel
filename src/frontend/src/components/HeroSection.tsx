import { useParallax } from "@/hooks/useScrollAnimation";
import { generalInquiryWhatsApp } from "@/lib/whatsapp";
import { useEffect, useState } from "react";

export function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  const parallaxOffset = useParallax(0.4);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Parallax background */}
      <div
        className="absolute inset-0 scale-110"
        style={{ transform: `translateY(${parallaxOffset}px) scale(1.1)` }}
      >
        <img
          src="/assets/images/hotel-exterior.jpg"
          alt="The Arians Hotel & Suites exterior entrance"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Bottom-heavy gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-transparent" />
      </div>

      {/* Top gold line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
        {/* Eyebrow */}
        <div
          className={`mb-5 transition-all duration-700 delay-200 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-primary text-xs sm:text-sm tracking-[0.3em] uppercase font-body font-medium">
            Delta State&rsquo;s Premier Luxury Experience
          </span>
        </div>

        {/* Headline */}
        <h1
          className={`font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground leading-tight mb-4 transition-all duration-700 delay-300 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          The Arians
          <br />
          <span className="text-primary italic">Hotel &amp; Suites</span>
        </h1>

        {/* Subheading */}
        <p
          className={`font-body text-base sm:text-lg md:text-xl text-foreground/70 max-w-xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-500 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Experience Luxury, Comfort &amp; Elegance in the heart of Udu, Delta
          State.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-700 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button
            type="button"
            onClick={() =>
              document
                .querySelector("#rooms")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-luxury text-sm px-8 py-4"
            data-ocid="hero.explore_rooms_button"
          >
            Explore Rooms
          </button>
          <a
            href={generalInquiryWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-luxury-outline text-sm px-8 py-4 flex items-center justify-center gap-2"
            data-ocid="hero.book_whatsapp_button"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Book via WhatsApp
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className={`mt-16 flex flex-col items-center gap-2 transition-all duration-700 delay-1000 ${
            loaded ? "opacity-60" : "opacity-0"
          }`}
          aria-hidden="true"
        >
          <span className="text-xs text-foreground/60 tracking-[0.2em] uppercase font-body">
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-primary/60 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
