import { Facebook, Instagram, Twitter, Linkedin, Heart, ArrowUp } from "lucide-react";
import { CLINIC_DATA } from "../data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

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

  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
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
    <footer className="bg-[#1A2E26] text-cream-100/90 pt-16 pb-8 border-t border-sage-700/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-cream-200/10">
          {/* Logo Brand / Summary Column */}
          <div className="md:col-span-4 space-y-4 text-left">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-3 cursor-pointer focus:outline-hidden group"
              id="footer-logo-btn"
            >
              <div className="w-10 h-10 rounded-full bg-blush-600 flex items-center justify-center text-white shadow-sm shrink-0">
                <span className="font-heading font-bold text-lg">R</span>
              </div>
              <div className="text-left">
                <span className="block font-heading text-lg sm:text-xl font-bold tracking-tight text-white leading-none">
                  {CLINIC_DATA.name}
                </span>
                {/* Animated transition line */}
                <div className="h-[2px] w-0 bg-blush-500 group-hover:w-full transition-all duration-500 ease-out mt-1.5" />
                <span className="block text-[9px] tracking-widest text-blush-500 uppercase font-bold mt-1">
                  Skin Sanctuary
                </span>
              </div>
            </button>
            <p className="text-xs text-cream-100/60 max-w-sm font-light leading-relaxed">
              Elevating dermatological and aesthetic medical science in Karachi. Experience premium skincare therapies designed with individualized compassion and professional sterile safety.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-blush-600 hover:text-white flex items-center justify-center text-cream-100/60 transition"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-blush-600 hover:text-white flex items-center justify-center text-cream-100/60 transition"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-blush-600 hover:text-white flex items-center justify-center text-cream-100/60 transition"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-blush-600 hover:text-white flex items-center justify-center text-cream-100/60 transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="md:col-span-2 space-y-4 text-left">
            <h4 className="font-heading text-xs uppercase font-bold text-blush-500 tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              <li>
                <button
                  onClick={() => scrollToId("home")}
                  className="hover:text-blush-500 transition focus:outline-hidden cursor-pointer"
                >
                  Homepage
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("services")}
                  className="hover:text-blush-500 transition focus:outline-hidden cursor-pointer"
                >
                  Clinical Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("about")}
                  className="hover:text-blush-500 transition focus:outline-hidden cursor-pointer"
                >
                  About Story
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("doctors")}
                  className="hover:text-blush-500 transition focus:outline-hidden cursor-pointer"
                >
                  Dermatologist
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToId("testimonials")}
                  className="hover:text-blush-500 transition focus:outline-hidden cursor-pointer"
                >
                  Patient Reviews
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="font-heading text-xs uppercase font-bold text-blush-500 tracking-wider">
              Reach Us
            </h4>
            <ul className="space-y-3 text-xs font-light">
              <li className="leading-relaxed text-cream-100/60">
                Plot#102, Shop#1, Imperial Residency, Siraj ud-Daulah Rd, Bahadurabad, Karachi, Pakistan
              </li>
              <li>
                <span className="block text-[10px] text-blush-500 uppercase font-bold">Phone Support</span>
                <a
                  href={`tel:${CLINIC_DATA.contact}`}
                  className="text-white font-bold hover:text-blush-500 transition"
                >
                  {CLINIC_DATA.contactFormatted}
                </a>
              </li>
              <li>
                <span className="block text-[10px] text-blush-500 uppercase font-bold">Clinic Email</span>
                <a href="mailto:info@reviveskin.pk" className="text-cream-100/60 hover:text-blush-500 transition">
                  info@reviveskin.pk
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Booking Banner reminder */}
          <div className="md:col-span-3 space-y-4 text-left bg-white/5 p-6 rounded-[24px] border border-white/10 flex flex-col justify-between">
            <div>
              <h4 className="font-heading text-sm font-bold text-white leading-tight">
                Ready to revive your glow?
              </h4>
              <p className="text-[11px] text-cream-100/60 mt-1 leading-relaxed">
                Skip the queue. Book your preferred clinical consultation slot online immediately.
              </p>
            </div>
            <button
              onClick={scrollToBooking}
              className="w-full text-center py-2.5 bg-blush-600 hover:bg-blush-700 text-white font-bold text-xs rounded-full shadow-sm transition"
              id="footer-book-btn"
            >
              Book Slot Online Now
            </button>
          </div>
        </div>

        {/* Legal Bottom line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-cream-100/40">
          <p>© {new Date().getFullYear()} Revive Skincare Clinic. All Rights Reserved.</p>
          <div className="flex items-center gap-1.5 mt-4 sm:mt-0">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-blush-600 fill-current animate-pulse" />
            <span>in Karachi, Pakistan</span>
          </div>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-full bg-white/5 hover:bg-blush-600 text-white hover:scale-105 transition-all focus:outline-hidden mt-4 sm:mt-0 cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
