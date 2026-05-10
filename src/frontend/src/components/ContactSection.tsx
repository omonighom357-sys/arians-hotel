import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { generalInquiryWhatsApp, inquiryFormWhatsApp } from "@/lib/whatsapp";
import type { ContactInfo } from "@/types/hotel";
import { useState } from "react";

interface ContactSectionProps {
  info: ContactInfo;
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-4 items-start">
      <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 text-primary">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground font-body tracking-wide uppercase mb-0.5">
          {label}
        </p>
        <p className="text-sm text-foreground font-body break-words">{value}</p>
      </div>
    </div>
  );
}

export function ContactSection({ info }: ContactSectionProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.08 });
  const [form, setForm] = useState({
    name: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    room: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(inquiryFormWhatsApp(form), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-muted/20"
      data-ocid="contact.section"
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-primary text-xs tracking-[0.3em] uppercase font-body">
            Reach Us
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-foreground mt-3 mb-4">
            Get in Touch
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </div>

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`grid md:grid-cols-2 gap-8 max-w-5xl mx-auto transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Left — Info + Map placeholder */}
          <div className="space-y-6">
            <div className="bg-card border border-border/50 rounded-2xl p-7 space-y-5">
              <h3 className="font-display text-2xl text-foreground">
                Hotel Information
              </h3>

              <InfoRow
                icon={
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
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                }
                label="Address"
                value={info.address}
              />

              <InfoRow
                icon={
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
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                }
                label="Landmarks"
                value={info.addressNote}
              />

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-background/50 rounded-lg p-4 text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-body mb-1">
                    Check-In
                  </p>
                  <p className="font-display text-lg text-primary">
                    {info.checkIn}
                  </p>
                </div>
                <div className="bg-background/50 rounded-lg p-4 text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-body mb-1">
                    Check-Out
                  </p>
                  <p className="font-display text-lg text-primary">
                    {info.checkOut}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide font-body mb-2">
                  Payment
                </p>
                <p className="text-sm text-foreground font-body">
                  {info.payment}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {info.amenities.map((a) => (
                  <span
                    key={a}
                    className="px-2.5 py-1 text-xs bg-primary/10 text-primary/80 border border-primary/20 rounded-full font-body"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-card border border-border/50 rounded-2xl p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 text-primary">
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
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground font-body">
                  Udu L.G.A., Delta State
                </p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">
                  Behind National Traders Assembly
                </p>
              </div>
            </div>
          </div>

          {/* Right — Quick booking form */}
          <div className="bg-card border border-border/50 rounded-2xl p-7 flex flex-col">
            <h3 className="font-display text-2xl text-foreground mb-2">
              Quick Reservation
            </h3>
            <p className="text-sm text-muted-foreground font-body mb-6 leading-relaxed">
              Fill in your details and we&rsquo;ll open WhatsApp with your
              booking request — our team responds within minutes.
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 flex-1"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-xs text-muted-foreground font-body uppercase tracking-wide block mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="w-full bg-background border border-border/60 rounded-lg px-3 py-2.5 text-sm text-foreground font-body placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                    required
                    data-ocid="contact.name_input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="text-xs text-muted-foreground font-body uppercase tracking-wide block mb-1.5"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    placeholder="08012345678"
                    className="w-full bg-background border border-border/60 rounded-lg px-3 py-2.5 text-sm text-foreground font-body placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                    required
                    data-ocid="contact.phone_input"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-room"
                  className="text-xs text-muted-foreground font-body uppercase tracking-wide block mb-1.5"
                >
                  Room Type
                </label>
                <select
                  id="contact-room"
                  value={form.room}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, room: e.target.value }))
                  }
                  className="w-full bg-background border border-border/60 rounded-lg px-3 py-2.5 text-sm text-foreground font-body focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  required
                  data-ocid="contact.room_select"
                >
                  <option value="" disabled>
                    Select a room
                  </option>
                  {[
                    "Silver Room (₦19,800)",
                    "Gold Room (₦25,000)",
                    "Diamond Room (₦35,000)",
                    "White House Suite (₦45,000)",
                    "Presidential Suite (₦55,000)",
                  ].map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="contact-checkin"
                    className="text-xs text-muted-foreground font-body uppercase tracking-wide block mb-1.5"
                  >
                    Check-In
                  </label>
                  <input
                    id="contact-checkin"
                    type="date"
                    value={form.checkIn}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, checkIn: e.target.value }))
                    }
                    className="w-full bg-background border border-border/60 rounded-lg px-3 py-2.5 text-sm text-foreground font-body focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                    required
                    data-ocid="contact.checkin_input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-checkout"
                    className="text-xs text-muted-foreground font-body uppercase tracking-wide block mb-1.5"
                  >
                    Check-Out
                  </label>
                  <input
                    id="contact-checkout"
                    type="date"
                    value={form.checkOut}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, checkOut: e.target.value }))
                    }
                    className="w-full bg-background border border-border/60 rounded-lg px-3 py-2.5 text-sm text-foreground font-body focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                    required
                    data-ocid="contact.checkout_input"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-luxury w-full flex items-center justify-center gap-3 py-4 mt-2"
                data-ocid="contact.whatsapp_submit_button"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Book via WhatsApp
              </button>

              <a
                href={generalInquiryWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury-outline w-full text-center flex items-center justify-center gap-2 py-3 text-sm"
                data-ocid="contact.whatsapp_button"
              >
                Send General Inquiry
              </a>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
