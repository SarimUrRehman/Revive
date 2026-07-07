import React from "react";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { CLINIC_DATA } from "../data";
import { useInView } from "../hooks/useInView";

export default function Contact() {
  const [ref, isInView] = useInView();

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`py-20 bg-cream-100 transition-all duration-1000 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-sage-700 bg-white/60 border border-sage-700/10 px-4 py-1.5 rounded-full inline-block">
            Find Our Clinic
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-sage-700 tracking-tight leading-none">
            Location, Directions & <span className="italic text-blush-600 font-normal">Timing</span>
          </h2>
          <p className="text-base text-charcoal-800/80 font-light leading-relaxed">
            Conveniently nestled in Bahadurabad, Karachi. Drop by, send us an email, or give us a call today.
          </p>
        </div>

        {/* Contact details grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Contact Details Left Side */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left bg-white border border-sage-700/10 p-6 sm:p-10 rounded-[32px] shadow-sm">
            <div className="space-y-6">
              <h3 className="font-heading text-2xl font-bold text-sage-700">
                Clinic Details
              </h3>
              <p className="text-xs text-charcoal-800/70 font-light leading-relaxed">
                If you have immediate medical emergencies or require adjustments to your scheduled appointments, please call our desk directly.
              </p>

              <div className="space-y-5 pt-4">
                {/* Address Item */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-cream-100 flex items-center justify-center text-sage-700 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-sage-700 uppercase tracking-wider">
                      Physical Address
                    </span>
                    <p className="text-xs text-charcoal-800/80 font-light leading-relaxed mt-1">
                      {CLINIC_DATA.address}
                    </p>
                  </div>
                </div>

                {/* Phone Item */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-cream-100 flex items-center justify-center text-sage-700 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-sage-700 uppercase tracking-wider">
                      Click-to-Call Phone
                    </span>
                    <a
                      href={`tel:${CLINIC_DATA.contact}`}
                      className="inline-block text-sm font-bold text-blush-600 hover:text-blush-700 transition mt-1"
                      id="clickable-phone-link"
                    >
                      {CLINIC_DATA.contactFormatted}
                    </a>
                    <span className="block text-[10px] text-sage-700/60 font-light">
                      (Tap from smartphone to dial immediately)
                    </span>
                  </div>
                </div>

                {/* Clinical Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-cream-100 flex items-center justify-center text-sage-700 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-sage-700 uppercase tracking-wider">
                      Operating Hours
                    </span>
                    <div className="mt-1.5 space-y-1">
                      {CLINIC_DATA.hours.map((h, idx) => (
                        <div key={idx} className="flex justify-between gap-4 text-xs font-light">
                          <span className="text-charcoal-800/80 font-bold">{h.days}:</span>
                          <span className="text-sage-700 font-bold">{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Verification / Security note */}
            <div className="pt-6 border-t border-sage-700/10 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-sage-700 shrink-0" />
              <span className="text-[10px] text-charcoal-800/70 font-light leading-relaxed">
                Authorized clinical facility compliant with Sindh Healthcare Commission (SHCC) hygiene requirements.
              </span>
            </div>
          </div>

          {/* Map Right Side */}
          <div className="lg:col-span-7 rounded-[32px] overflow-hidden border border-sage-700/10 shadow-sm h-96 lg:h-auto min-h-[350px]">
            <iframe
              src={CLINIC_DATA.mapIframeUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer"
              title="Google Map of Revive Dermatology Clinic Karachi"
              className="grayscale hover:grayscale-0 transition-all duration-700"
              id="google-maps-iframe"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
