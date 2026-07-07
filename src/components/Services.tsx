import React from "react";
import { SERVICES } from "../data";
import ServiceCard from "./ServiceCard";
import { useInView } from "../hooks/useInView";

interface ServicesProps {
  onBookService: (serviceId: string) => void;
}

export default function Services({ onBookService }: ServicesProps) {
  const [ref, isInView] = useInView();

  return (
    <section
      id="services"
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`py-20 bg-cream-100 transition-all duration-1000 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-sage-700 bg-white/60 border border-sage-700/10 px-4 py-1.5 rounded-full inline-block">
            Signature Treatments
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-sage-700 tracking-tight leading-none">
            Reveal Your <span className="italic text-blush-600 font-normal">Best Skin</span>
          </h2>
          <p className="text-base text-charcoal-800/80 font-light leading-relaxed">
            Karachi's premier aesthetic clinic. Where medical precision meets boutique skincare in a sanctuary of healing.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="h-full">
              <ServiceCard service={service} onBookClick={onBookService} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
