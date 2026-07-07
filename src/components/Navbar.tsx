import { useState, useEffect } from "react";
import { Menu, X, Calendar } from "lucide-react";
import { CLINIC_DATA } from "../data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Handle glassmorphism on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Simple active link detection
      const sections = ["home", "services", "about", "doctors", "testimonials", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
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

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Services", id: "services" },
    { label: "About", id: "about" },
    { label: "Doctors", id: "doctors" },
    { label: "Reviews", id: "testimonials" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-cream-100/95 backdrop-blur-md shadow-xs border-b border-sage-700/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3 group cursor-pointer focus:outline-hidden"
            id="nav-logo-btn"
          >
            <div className="w-8 h-8 bg-sage-700 rounded-full flex items-center justify-center text-cream-100 shadow-xs group-hover:bg-sage-600 transition-colors duration-300 shrink-0">
              <span className="font-heading font-bold italic text-base">R</span>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm sm:text-base md:text-lg font-heading font-bold tracking-tight text-sage-700 leading-none">
                {CLINIC_DATA.name}
              </span>
              {/* Animated transition line */}
              <div className="h-[2px] w-0 bg-blush-600 group-hover:w-full transition-all duration-500 ease-out mt-1" />
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-xs uppercase tracking-widest font-bold transition-colors duration-200 cursor-pointer focus:outline-hidden relative py-1 ${
                  activeSection === link.id
                    ? "text-sage-700"
                    : "text-sage-700/60 hover:text-sage-700"
                }`}
                id={`nav-link-${link.id}`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-1/4 right-1/4 h-[1.5px] bg-sage-700 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Book Appointment CTA */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => scrollToSection("booking")}
              className="flex items-center gap-1.5 bg-sage-700 hover:bg-sage-800 text-cream-50 px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase shadow-xs hover:shadow-md hover:scale-[1.02] active:scale-98 transition-all duration-300 cursor-pointer focus:outline-hidden"
              id="desktop-book-btn"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Now
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-sage-700 p-2 hover:bg-cream-200/50 rounded-full transition-colors focus:outline-hidden"
              aria-label="Toggle Menu"
              id="mobile-menu-toggle"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMenuOpen && (
        <div
          className="md:hidden bg-cream-100 border-b border-sage-700/10 shadow-lg animate-fade-in absolute left-0 right-0 top-full"
          id="mobile-nav-panel"
        >
          <div className="px-4 py-6 space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`block w-full text-left px-4 py-2.5 rounded-full text-xs uppercase tracking-widest font-bold transition-colors duration-200 ${
                  activeSection === link.id
                    ? "bg-sage-700 text-cream-50 px-4"
                    : "text-sage-700/70 hover:bg-cream-200/50 hover:text-sage-700"
                }`}
                id={`mobile-nav-link-${link.id}`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 border-t border-sage-700/10">
              <button
                onClick={() => scrollToSection("booking")}
                className="w-full flex items-center justify-center gap-2 py-3 bg-sage-700 hover:bg-sage-800 text-cream-50 font-bold text-xs uppercase tracking-widest rounded-full shadow-xs transition-all"
                id="mobile-book-btn"
              >
                <Calendar className="w-4 h-4" />
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
