import type {
  ContactInfo,
  GalleryItem,
  Room,
  Testimonial,
} from "@/types/hotel";

export const rooms: Room[] = [
  {
    id: "silver-room",
    name: "Silver Room",
    price: "₦19,800",
    priceNote: "per night",
    description:
      "Standard comfort with modern amenities — the perfect base for a relaxing stay.",
    image: "/assets/images/room-silver.jpg",
    amenities: ["AC", "WiFi", "TV", "Hot Shower"],
  },
  {
    id: "gold-room",
    name: "Gold Room",
    price: "₦25,000",
    priceNote: "per night",
    description:
      "Spacious gold-class room with premium furnishings for elevated comfort.",
    image: "/assets/images/room-gold.jpg",
    amenities: ["AC", "WiFi", "TV", "Hot Shower", "Mini Fridge"],
  },
  {
    id: "diamond-room",
    name: "Diamond Room",
    price: "₦35,000",
    priceNote: "per night",
    description:
      "Superior diamond-class room with a deep-soaking bathtub for ultimate relaxation.",
    image: "/assets/images/room-diamond.jpg",
    amenities: [
      "AC",
      "WiFi",
      "TV",
      "Hot Shower",
      "Mini Fridge",
      "Balcony",
      "Bathtub",
    ],
  },
  {
    id: "white-house-suite",
    name: "White House Suite",
    price: "₦45,000",
    priceNote: "per night",
    description:
      "Elegant White House Suite with full living area, kitchen, and complimentary breakfast.",
    image: "/assets/images/room-whitehouse.jpg",
    amenities: [
      "AC",
      "WiFi",
      "TV",
      "Living Area",
      "Kitchen",
      "Bathtub",
      "Breakfast",
    ],
  },
  {
    id: "presidential-suite",
    name: "Presidential Suite",
    price: "₦55,000",
    priceNote: "per night",
    description:
      "Our finest suite. The ultimate luxury experience with butler service, private lounge, and premium bar.",
    image: "/assets/images/room-presidential.jpg",
    amenities: [
      "All Amenities",
      "Butler Service",
      "Private Lounge",
      "Premium Bar",
    ],
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: "/assets/images/hotel-exterior.jpg",
    alt: "The Arians Hotel & Suites main entrance",
    caption: "Grand Entrance",
  },
  {
    id: "g2",
    src: "/assets/images/hotel-exterior-2.jpg",
    alt: "The Arians Hotel & Suites exterior wide view",
    caption: "Hotel Exterior",
  },
  {
    id: "g3",
    src: "/assets/images/hotel-exterior-3.jpg",
    alt: "The Arians Hotel & Suites with signage",
    caption: "Hotel Signage",
  },
  {
    id: "g4",
    src: "/assets/images/hotel-corridor.jpg",
    alt: "Premium hotel corridor",
    caption: "Premium Corridors",
  },
  {
    id: "g5",
    src: "/assets/images/hotel-room-green.jpg",
    alt: "Luxury hotel room interior",
    caption: "Luxurious Rooms",
  },
  {
    id: "g6",
    src: "/assets/images/room-silver.jpg",
    alt: "Silver Room interior",
    caption: "Silver Room",
  },
  {
    id: "g7",
    src: "/assets/images/room-gold.jpg",
    alt: "Gold Room interior",
    caption: "Gold Room",
  },
  {
    id: "g8",
    src: "/assets/images/hotel-pool.jpg",
    alt: "Swimming pool area",
    caption: "Pool Area",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Chukwuemeka O.",
    role: "Lagos Business Executive",
    rating: 5,
    review:
      "Exceptional stay at Arians! The rooms were immaculate, service was outstanding, and the atmosphere was truly luxurious. Will definitely return.",
  },
  {
    id: "t2",
    name: "Ngozi A.",
    role: "Abuja",
    rating: 5,
    review:
      "The Presidential Suite exceeded all expectations. World-class amenities, warm staff, and stunning surroundings. A hidden gem in Delta State!",
  },
  {
    id: "t3",
    name: "Biodun F.",
    role: "Port Harcourt",
    rating: 5,
    review:
      "Perfect venue for our corporate event. The event hall was magnificent, the food was excellent, and the hotel team was incredibly professional.",
  },
  {
    id: "t4",
    name: "Adaeze M.",
    role: "Enugu",
    rating: 5,
    review:
      "From check-in to check-out, everything was perfect. The pool area is beautiful and the spa services are first-class. Highly recommended!",
  },
];

export const contactInfo: ContactInfo = {
  address:
    "No. 5 Udu Road, Off Chief Ofobruku Road, Udu L.G.A., Delta State, Nigeria",
  addressNote: "Behind National Traders Assembly, Old Delta Steel Complex Rd",
  checkIn: "2:00 PM",
  checkOut: "12:00 PM",
  whatsapp: "2348012345678",
  amenities: [
    "Swimming Pool",
    "Event Hall",
    "Spa",
    "Restaurant",
    "Bar",
    "Shawarma Spot",
  ],
  payment: "Cash & Bank Transfer accepted",
  smokingPolicy: "₦100,000 fine for smoking in non-smoking areas",
};
