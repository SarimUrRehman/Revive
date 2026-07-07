import React from "react";
import { Star, Quote, CheckCircle } from "lucide-react";
import { TESTIMONIALS, CLINIC_DATA } from "../data";
import { useInView } from "../hooks/useInView";

export default function Testimonials() {
  const [ref, isInView] = useInView();

  return (
    <section
      id="testimonials"
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`py-20 bg-cream-100 transition-all duration-1000 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-sage-700 bg-white/60 border border-sage-700/10 px-4 py-1.5 rounded-full inline-block">
            Patient Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-sage-700 tracking-tight leading-none">
            Loved By Skin-Conscious <span className="italic text-blush-600 font-normal">Patients</span>
          </h2>

          {/* Quick Summary Badge inside Header */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <span className="text-xl font-bold text-[#2C2C2C]">{CLINIC_DATA.rating}</span>
            <div className="flex text-[#F27D26]">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 fill-current ${
                    i < Math.floor(CLINIC_DATA.rating) ? "text-[#F27D26]" : "opacity-30"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-charcoal-800/80 font-bold">
              Based on {CLINIC_DATA.reviewCount} total patient reviews
            </span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-[32px] p-6 sm:p-8 border border-sage-700/5 hover:border-blush-600/40 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between text-left relative"
              id={`testimonial-card-${testimonial.id}`}
            >
              {/* Quote Mark background */}
              <div className="absolute right-6 top-6 text-sage-700/5 pointer-events-none">
                <Quote className="w-12 h-12 stroke-[1.5px]" />
              </div>

              <div>
                {/* Stars Row */}
                <div className="flex items-center gap-1 text-[#F27D26] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 fill-current ${
                        i < testimonial.rating ? "text-[#F27D26]" : "opacity-30"
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-charcoal-800/80 font-light leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Author Row */}
              <div className="flex items-center justify-between pt-4 border-t border-sage-700/5">
                <div>
                  <h4 className="font-heading text-sm font-bold text-sage-700 flex flex-wrap items-center gap-2">
                    {testimonial.name}
                    {testimonial.verified && (
                      <span className="inline-flex items-center text-[9px] text-sage-700 bg-cream-100 px-2 py-0.5 rounded-full font-sans font-bold uppercase tracking-wider">
                        <CheckCircle className="w-3 h-3 text-sage-700 mr-1" />
                        Verified
                      </span>
                    )}
                  </h4>
                  <span className="text-[10px] text-sage-700/60 font-bold uppercase tracking-wider block mt-1">
                    Treatment: {testimonial.service}
                  </span>
                </div>
                <span className="text-[10px] text-charcoal-800/50 font-light font-mono">
                  {testimonial.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
