import React from "react";
import { ShieldCheck, Heart, Sparkles, Award } from "lucide-react";
import { useInView } from "../hooks/useInView";

export default function About() {
  const [ref, isInView] = useInView();

  const corePillars = [
    {
      icon: <Award className="w-6 h-6 text-sage-700" />,
      title: "Medical Expertise",
      description: "Led by certified dermatologists holding advanced clinical qualifications and members of the Pakistan Association of Dermatologists (PAD)."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-sage-700" />,
      title: "Sterile & Hygienic",
      description: "We enforce surgical-grade sterilization protocols and state-of-the-art sterile disposal to ensure patients feel safe and secure."
    },
    {
      icon: <Heart className="w-6 h-6 text-sage-700" />,
      title: "Patient-First Care",
      description: "No cookie-cutter plans. We analyze your specific skin type, lifestyle, and clinical history to develop personalized timelines."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-sage-700" />,
      title: "Modern Technology",
      description: "Equipped with FDA-approved medical lasers, state-of-the-art radiofrequency devices, and organic cosmetic compounds."
    }
  ];

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`py-20 bg-cream-100 transition-all duration-1000 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* About Left Visuals */}
          <div className="lg:col-span-5 relative order-last lg:order-first">
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div className="absolute inset-0 bg-sage-700/5 rounded-[32px] filter blur-xl transform scale-105 pointer-events-none" />

              {/* Stacked Images/Accents */}
              <div className="relative bg-white border border-sage-700/10 p-8 rounded-[32px] shadow-sm">
                <span className="text-[10px] uppercase tracking-widest text-sage-700 font-bold block mb-2">
                  OUR PHILOSOPHY
                </span>
                <h3 className="font-heading text-2xl font-bold text-sage-700 leading-tight mb-4">
                  "Healthy skin is the reflection of overall wellness."
                </h3>
                <p className="text-xs text-charcoal-800/80 leading-relaxed font-light mb-6">
                  At Revive, we believe aesthetics should never be separated from medical safety. Our goal is to enhance your skin's health from within, using advanced, evidence-based dermatological science.
                </p>

                {/* Micro statistic */}
                <div className="border-t border-sage-700/10 pt-4 flex items-center justify-between">
                  <div>
                    <span className="block font-heading text-3xl font-bold text-sage-700">100%</span>
                    <span className="text-[9px] uppercase tracking-widest text-sage-700 font-bold opacity-60">
                      Hygiene Compliant
                    </span>
                  </div>
                  <div>
                    <span className="block font-heading text-3xl font-bold text-sage-700">12k+</span>
                    <span className="text-[9px] uppercase tracking-widest text-sage-700 font-bold opacity-60">
                      Skincare Plans
                    </span>
                  </div>
                </div>
              </div>

              {/* Accent shape */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blush-600/10 rounded-full filter blur-md pointer-events-none" />
            </div>
          </div>

          {/* About Right Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest font-bold text-sage-700 bg-white/60 border border-sage-700/10 px-4 py-1.5 rounded-full inline-block">
                About Our Clinic
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-sage-700 tracking-tight leading-none">
                Premium Dermatology Focused on <span className="italic text-blush-600 font-normal">Medical Excellence</span>
              </h2>
              <p className="text-base text-charcoal-800/80 font-light leading-relaxed">
                Revive was founded with a singular vision: to bridge the gap between pampering cosmetic treatments and clinical medical expertise. Located in the heart of Karachi, our clinic is designed to be a sanctuary where patients receive high-end aesthetic upgrades in a warm, relaxed, yet strictly sterile environment.
              </p>
            </div>

            {/* Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {corePillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-sage-700/5 hover:border-blush-600/40 shadow-xs hover:shadow-md transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-full bg-cream-100 flex items-center justify-center mb-4 text-sage-700">
                    {pillar.icon}
                  </div>
                  <h4 className="font-heading text-lg font-bold text-sage-700 mb-1">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-charcoal-800/70 leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
