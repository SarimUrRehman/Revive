import { Star, ArrowRight, ShieldCheck, Clock, MapPin } from "lucide-react";
import { CLINIC_DATA } from "../data";

export default function Hero() {
  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 bg-cream-100 overflow-hidden"
    >
      {/* Background Graphic Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-blush-100/30 to-transparent pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-sage-50/60 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 right-20 w-[600px] h-[600px] rounded-full bg-blush-100/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 text-left animate-fade-in">
            {/* Google-Style Rating Badge */}
            <div
              className="inline-flex items-center gap-2 bg-white/60 border border-blush-600/30 px-4 py-2 rounded-full"
              id="google-rating-badge"
            >
              <div className="flex items-center">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                  alt="Google G"
                  className="w-4 h-4 mr-2"
                  referrerPolicy="no-referrer"
                />
                <span className="text-xs font-bold text-charcoal-800">
                  {CLINIC_DATA.rating}
                </span>
                <div className="flex ml-1.5 text-[#F27D26]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 fill-current ${
                        i < Math.floor(CLINIC_DATA.rating)
                          ? "text-[#F27D26]"
                          : "opacity-40"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <span className="w-px h-3.5 bg-sage-700/10" />
              <span className="text-xs font-bold text-sage-700/80">
                {CLINIC_DATA.reviewCount} <span className="font-normal opacity-70">Reviews</span>
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading leading-[0.95] text-sage-700 tracking-tight">
                Reveal Your <br />
                <span className="italic text-blush-600">Best Skin.</span>
              </h1>
              <p className="text-lg leading-relaxed text-charcoal-800/80 max-w-xl font-light">
                Karachi's premier aesthetic clinic. Where medical precision meets boutique skincare in a sanctuary of healing. Led by Dr. Ayesha Khan.
              </p>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={scrollToBooking}
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-sage-700 hover:bg-sage-800 text-cream-50 font-bold text-xs tracking-widest uppercase rounded-full shadow-xs hover:shadow-md hover:scale-[1.01] active:scale-98 transition-all duration-300 cursor-pointer focus:outline-hidden"
                id="hero-book-cta"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={scrollToServices}
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-transparent hover:bg-cream-200/40 text-sage-700 font-bold text-xs tracking-widest uppercase rounded-full border border-sage-700/25 hover:border-sage-700 transition-all duration-300 cursor-pointer focus:outline-hidden"
                id="hero-services-cta"
              >
                Explore Treatments
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-sage-700/10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sage-700 shrink-0" />
                <span className="text-xs font-bold text-sage-700/80 uppercase tracking-wider">FDA-Approved</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sage-700 shrink-0" />
                <span className="text-xs font-bold text-sage-700/80 uppercase tracking-wider">Sterile Clinic</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sage-700 shrink-0" />
                <span className="text-xs font-bold text-sage-700/80 uppercase tracking-wider">Karachi</span>
              </div>
            </div>
          </div>

          {/* Hero Right Images / Visual Container */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              {/* Outer Glow behind image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blush-600/10 to-sage-700/5 rounded-[40px] filter blur-xl transform scale-105 pointer-events-none" />

              {/* Main Image Frame */}
              <div className="relative rounded-[40px] overflow-hidden border border-sage-700/10 shadow-lg aspect-4/3 sm:aspect-16/10 lg:aspect-4/5 xl:aspect-1/1">
                <img
                  src="/src/assets/images/clinic_hero_bg_1783424222134.jpg"
                  alt="Revive Lobby"
                  className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                  id="hero-main-img"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-linear-to-t from-charcoal-900/10 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Float Card: Address & Location info */}
              <div
                className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md p-5 rounded-[24px] shadow-md border border-sage-700/5 max-w-xs hidden sm:flex items-start gap-3"
                id="hero-floating-card"
              >
                <div className="w-9 h-9 rounded-full bg-cream-100 flex items-center justify-center text-sage-700 shrink-0">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-sage-700 uppercase tracking-wider">
                    Our Location
                  </span>
                  <p className="text-xs text-charcoal-800/80 mt-1 leading-relaxed">
                    Plot 102, Imperial Residency, Bahadurabad, Karachi
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
