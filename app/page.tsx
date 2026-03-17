import HeroSection from "@/components/sections/HeroSection";
import TrustSignals from "@/components/sections/TrustSignals";
import AboutSection from "@/components/sections/AboutSection";
import MenuSection from "@/components/sections/MenuSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ReservationSection from "@/components/sections/ReservationSection";
import LocationSection from "@/components/sections/LocationSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSignals />
      <AboutSection />
      <MenuSection />
      <GallerySection />
      <TestimonialsSection />
      <ReservationSection />
      <LocationSection />
    </>
  );
}
