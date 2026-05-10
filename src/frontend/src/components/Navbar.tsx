import { generalInquiryWhatsApp } from "@/lib/whatsapp";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Rooms", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-card/95 backdrop-blur-md shadow-[0_4px_32px_rgba(0,0,0,0.4)] border-b border-border/50"
            : "bg-transparent"
        }`}
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
              aria-label="The Arians Hotel & Suites — scroll to top"
              data-ocid="navbar.logo"
            >
              <img
                src="/assets/images/logo.png"
                alt="Arians Hotels golden lion logo"
                className="h-10 w-10 sm:h-12 sm:w-12 object-contain drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]"
              />
              <span className="font-display text-lg sm:text-xl text-foreground group-hover:text-primary transition-colors duration-300">
                The Arians
              </span>
            </button>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm font-body font-medium text-foreground/80 hover:text-primary transition-colors duration-300 tracking-wide relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
                  data-ocid={`navbar.${link.label.toLowerCase()}_link`}
                >
                  {link.label}
                </button>
              ))}
              <a
                href={generalInquiryWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury text-sm ml-4"
                data-ocid="navbar.book_button"
              >
                Book Now
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="md:hidden p-2 rounded-md text-foreground hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              data-ocid="navbar.hamburger_button"
            >
              <div className="w-6 flex flex-col gap-1.5 relative">
                <span
                  className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${
                    menuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${
                    menuOpen ? "opacity-0 scale-x-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${
                    menuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      </div>

      {/* Mobile menu panel */}
      <div
        ref={menuRef}
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 bg-card border-l border-border shadow-2xl md:hidden transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-modal="true"
        aria-label="Mobile navigation menu"
        data-ocid="navbar.mobile_menu"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-6 py-5 border-b border-border">
            <div className="flex items-center gap-3">
              <img
                src="/assets/images/logo.png"
                alt="Arians lion logo"
                className="h-8 w-8 object-contain"
              />
              <span className="font-display text-base text-foreground">
                The Arians
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="p-1 text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="navbar.mobile_close_button"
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
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col gap-1 px-4 py-6">
            {navLinks.map((link, i) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="text-left px-4 py-3 rounded-lg text-foreground/80 hover:text-primary hover:bg-primary/10 font-body font-medium transition-all duration-200"
                style={{ transitionDelay: menuOpen ? `${i * 50}ms` : "0ms" }}
                data-ocid={`navbar.mobile_${link.label.toLowerCase()}_link`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto px-6 pb-8">
            <a
              href={generalInquiryWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury w-full text-center block text-sm"
              data-ocid="navbar.mobile_book_button"
            >
              Book via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
