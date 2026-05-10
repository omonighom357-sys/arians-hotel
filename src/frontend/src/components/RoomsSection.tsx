import { rooms } from "@/data/hotelData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { RoomCard } from "./RoomCard";

const hotelAmenities = [
  { icon: "🏊", label: "Swimming Pool" },
  { icon: "🍽️", label: "Restaurant" },
  { icon: "🛆", label: "Spa & Wellness" },
  { icon: "🎉", label: "Event Hall" },
  { icon: "🍺", label: "Bar & Lounge" },
  { icon: "🥙", label: "Shawarma Spot" },
];

export function RoomsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section
      id="rooms"
      className="py-20 sm:py-28 bg-background"
      data-ocid="rooms.section"
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`text-center mb-14 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="text-primary text-xs tracking-[0.3em] uppercase font-body">
            Accommodations
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-foreground mt-3 mb-4">
            Our Rooms &amp; Suites
          </h2>
          <div className="w-16 h-px bg-primary mx-auto mb-6" />
          <p className="font-body text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
            From cozy comfort to presidential luxury — every room is designed to
            deliver an exceptional, memorable experience.
          </p>
        </div>

        {/* 5 rooms — 3 col desktop, 2 col tablet, 1 col mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {rooms.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i} />
          ))}
        </div>

        {/* Hotel amenities strip */}
        <div className="mt-16">
          <p className="text-center text-xs text-muted-foreground tracking-[0.2em] uppercase font-body mb-6">
            Hotel Facilities
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {hotelAmenities.map((a) => (
              <div
                key={a.label}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-card border border-border/40 text-center"
              >
                <span className="text-2xl" aria-hidden="true">
                  {a.icon}
                </span>
                <span className="text-xs font-body text-muted-foreground">
                  {a.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
