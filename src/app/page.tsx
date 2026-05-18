import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProjects from "@/components/FeaturedProjects";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutSection from "@/components/AboutSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-matte-black text-white">
      <Navbar />
      <Hero />
      <FeaturedProjects />
      <WhyChooseUs />
      <AboutSection />
      <AmenitiesSection />
      <Testimonials />
      <Gallery />
      <ContactSection />
      <Footer />
    </main>
  );
}
