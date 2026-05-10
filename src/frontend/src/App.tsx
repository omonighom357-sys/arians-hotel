import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { RoomsSection } from "@/components/RoomsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { contactInfo, galleryItems, testimonials } from "@/data/hotelData";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <RoomsSection />
        <GallerySection items={galleryItems} />
        <TestimonialsSection items={testimonials} />
        <ContactSection info={contactInfo} />
      </main>
      <Footer />
    </div>
  );
}
