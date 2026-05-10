export interface Room {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  description: string;
  image: string;
  amenities: string[];
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  review: string;
}

export interface ContactInfo {
  address: string;
  addressNote: string;
  checkIn: string;
  checkOut: string;
  whatsapp: string;
  amenities: string[];
  payment: string;
  smokingPolicy: string;
}
