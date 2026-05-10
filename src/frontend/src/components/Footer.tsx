import { generalInquiryWhatsApp } from "@/lib/whatsapp";

const quickLinks = [
  {
    label: "Home",
    action: () => window.scrollTo({ top: 0, behavior: "smooth" }),
  },
  {
    label: "Rooms",
    action: () =>
      document.querySelector("#rooms")?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    label: "Gallery",
    action: () =>
      document
        .querySelector("#gallery")
        ?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    label: "Testimonials",
    action: () =>
      document
        .querySelector("#testimonials")
        ?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    label: "Contact",
    action: () =>
      document
        .querySelector("#contact")
        ?.scrollIntoView({ behavior: "smooth" }),
  },
];

const roomLinks = [
  "Silver Room",
  "Gold Room",
  "Diamond Room",
  "White House Suite",
  "Presidential Suite",
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-card" data-ocid="footer.section">
      {/* Gold top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/images/logo.png"
                alt="Arians Hotels golden lion logo"
                className="h-10 w-10 object-contain drop-shadow-[0_0_6px_rgba(212,175,55,0.5)]"
              />
              <div>
                <p className="font-display text-base text-foreground leading-tight">
                  The Arians
                </p>
                <p className="text-xs text-muted-foreground font-body">
                  Hotel &amp; Suites
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-body leading-relaxed mb-5">
              Udu L.G.A., Delta State &mdash; where luxury meets warm Nigerian
              hospitality.
            </p>
            <a
              href={generalInquiryWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366]/15 border border-[#25D366]/30 text-sm text-[#25D366] hover:bg-[#25D366]/25 transition-colors font-body"
              data-ocid="footer.whatsapp_link"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-body font-semibold text-foreground text-xs tracking-widest uppercase mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors font-body"
                    data-ocid={`footer.${item.label.toLowerCase()}_link`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Rooms list */}
          <div>
            <h4 className="font-body font-semibold text-foreground text-xs tracking-widest uppercase mb-5">
              Rooms
            </h4>
            <ul className="space-y-3">
              {roomLinks.map((room) => (
                <li key={room}>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .querySelector("#rooms")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-sm text-muted-foreground hover:text-primary transition-colors font-body"
                  >
                    {room}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-body font-semibold text-foreground text-xs tracking-widest uppercase mb-5">
              Location
            </h4>
            <ul className="space-y-4 text-sm text-muted-foreground font-body">
              <li className="flex items-start gap-2.5">
                <svg
                  className="w-4 h-4 text-primary mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>
                  No. 5 Udu Road, Udu L.G.A.,
                  <br />
                  Delta State, Nigeria
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg
                  className="w-4 h-4 text-primary mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>
                  Check-in: 2:00 PM
                  <br />
                  Check-out: 12:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground font-body">
            &copy; {year} The Arians Hotel &amp; Suites. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground font-body">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
