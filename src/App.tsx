import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Doctors from "./components/Doctors";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import BookingForm from "./components/BookingForm";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");

  const handleBookService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    
    // Smooth scroll directly to booking section
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = bookingSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col justify-between overflow-x-hidden antialiased">
      {/* 1. Header Sticky Nav */}
      <Navbar />

      {/* Main Single Page Contents */}
      <main className="flex-grow">
        {/* 2. Hero Presentation */}
        <Hero />

        {/* 3. Our Brand Story / About */}
        <About />

        {/* 4. Specialist Dermatology Services Grid */}
        <Services onBookService={handleBookService} />

        {/* 5. Doctor Team Spotlights */}
        <Doctors />

        {/* 6. Why Choose Us (Stats Counters) */}
        <WhyChooseUs />

        {/* 7. Patient Testimonials & Google Summary */}
        <Testimonials />

        {/* 8. Online Scheduler Form */}
        <BookingForm selectedServiceId={selectedServiceId} />

        {/* 9. Map and Contact Channels */}
        <Contact />
      </main>

      {/* 10. Footer Footer elements */}
      <Footer />
    </div>
  );
}
