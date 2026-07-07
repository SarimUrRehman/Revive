import React from "react";
import { Award, GraduationCap, CheckCircle2 } from "lucide-react";
import { DOCTORS } from "../data";
import { useInView } from "../hooks/useInView";

export default function Doctors() {
  const [ref, isInView] = useInView();

  return (
    <section
      id="doctors"
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`py-20 bg-cream-100 transition-all duration-1000 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-sage-700 bg-white/60 border border-sage-700/10 px-4 py-1.5 rounded-full inline-block">
            Clinical Specialists
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-sage-700 tracking-tight leading-none">
            Meet Our Lead <span className="italic text-blush-600 font-normal">Dermatologist</span>
          </h2>
          <p className="text-base text-charcoal-800/80 font-light leading-relaxed">
            Your skin is in the hands of seasoned medical professionals committed to clinical precision and patient safety.
          </p>
        </div>

        {/* Doctor Spotlight Card */}
        {DOCTORS.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white border border-sage-700/10 rounded-[32px] overflow-hidden shadow-sm p-6 sm:p-10 lg:p-12 max-w-4xl mx-auto"
            id={`doctor-spotlight-${doctor.id}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Doctor Image Column */}
              <div className="md:col-span-5 text-center relative">
                <div className="absolute inset-0 bg-sage-700/5 rounded-[24px] filter blur-lg transform scale-105 pointer-events-none" />
                <div className="relative rounded-[24px] overflow-hidden border border-sage-700/10 shadow-sm aspect-square max-w-xs mx-auto">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    id={`doctor-portrait-img-${doctor.id}`}
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-sage-700/90 backdrop-blur-xs py-2 text-center">
                    <span className="text-[10px] text-cream-100 uppercase tracking-widest font-bold">
                      Consultant Dermatologist
                    </span>
                  </div>
                </div>
              </div>

              {/* Doctor Details Column */}
              <div className="md:col-span-7 space-y-6 text-left">
                <div className="space-y-1">
                  <h3 className="font-heading text-3xl font-bold text-sage-700">
                    {doctor.name}
                  </h3>
                  <p className="text-xs font-bold text-blush-600 uppercase tracking-widest">
                    {doctor.specialty}
                  </p>
                </div>

                <p className="text-sm text-charcoal-800/80 font-light leading-relaxed">
                  {doctor.bio}
                </p>

                {/* Qualifications */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2 text-sage-700 font-bold text-xs uppercase tracking-wider">
                    <GraduationCap className="w-5 h-5 text-sage-700" />
                    <span>Credentials & Education</span>
                  </div>
                  <ul className="space-y-2 pl-1">
                    {doctor.qualifications.map((qual, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="text-sage-700 font-bold text-xs shrink-0 mt-0.5">✦</span>
                        <span className="text-xs text-charcoal-800/80 font-light">
                          {qual}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Badges of excellence */}
                <div className="flex items-center gap-4 pt-4 border-t border-sage-700/10">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-sage-700" />
                    <span className="text-[10px] font-bold text-sage-700 uppercase tracking-widest">
                      PMC Certified
                    </span>
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-sage-700/10" />
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-sage-700" />
                    <span className="text-[10px] font-bold text-sage-700 uppercase tracking-widest">
                      12+ Years Exp
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
