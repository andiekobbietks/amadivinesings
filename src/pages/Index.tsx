import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import SocialSection from "@/components/SocialSection";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <div id="services">
        <ServicesSection />
      </div>
      <div id="connect">
        <SocialSection />
      </div>
      <BookingForm />
      <Footer />
    </div>
  );
};

export default Index;
