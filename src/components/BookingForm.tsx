import React, { useState } from "react";
import { CalendarDays, Phone, User, Mail, Clipboard, CheckCircle, Sparkles, AlertCircle, Clock } from "lucide-react";
import { SERVICES, CLINIC_DATA } from "../data";
import { AppointmentData } from "../types";

export default function BookingForm({ selectedServiceId }: { selectedServiceId: string }) {
  const [formData, setFormData] = useState<AppointmentData>({
    fullName: "",
    phone: "",
    email: "",
    serviceId: selectedServiceId || SERVICES[0].id,
    date: "",
    time: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof AppointmentData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  // Sync prop changes (when clicking booking in Services)
  React.useEffect(() => {
    if (selectedServiceId) {
      setFormData((prev) => ({ ...prev, serviceId: selectedServiceId }));
    }
  }, [selectedServiceId]);

  // Handle Input Changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear errors inline
    if (errors[name as keyof AppointmentData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // Basic Validation
  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof AppointmentData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Name must be at least 3 characters";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10,11}$/.test(formData.phone.replace(/[-+\s]/g, ""))) {
      // Basic Pak or global phone check (10 to 11 digits)
      newErrors.phone = "Please enter a valid phone number (10-11 digits)";
    }

    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.serviceId) {
      newErrors.serviceId = "Please select a service";
    }

    if (!formData.date) {
      newErrors.date = "Please select a preferred date";
    } else {
      // Validate date is not in the past
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = "Appointment date cannot be in the past";
      }
    }

    if (!formData.time) {
      newErrors.time = "Please select a preferred slot";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      // Trigger shake animation for validation failure
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setIsSubmitting(true);

    // Simulate database write delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Scroll slightly up into view of the success container
      const container = document.getElementById("booking");
      if (container) {
        container.scrollIntoView({ behavior: "smooth" });
      }
    }, 1500);
  };

  const selectedService = SERVICES.find((s) => s.id === formData.serviceId);

  // Generate date bounds for input picker (Restrict to today up to 3 months out)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const getMaxDate = () => {
    const max = new Date();
    max.setMonth(max.getMonth() + 3);
    return max.toISOString().split("T")[0];
  };

  // Hours available (between 11:00 AM and 07:30 PM, 30 min slots)
  const timeSlots = [
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "01:00 PM",
    "01:30 PM",
    "02:00 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
    "05:00 PM",
    "05:30 PM",
    "06:00 PM",
    "06:30 PM",
    "07:00 PM",
    "07:30 PM",
  ];

  return (
    <section id="booking" className="py-20 bg-cream-50 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blush-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-sage-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Success State */}
        {submitSuccess ? (
          <div
            className="bg-cream-100 border border-sage-200 rounded-3xl p-8 sm:p-12 shadow-xl text-center max-w-2xl mx-auto space-y-6 animate-scale-up"
            id="booking-success-container"
          >
            <div className="w-20 h-20 bg-sage-50 rounded-full flex items-center justify-center text-sage-700 mx-auto border-2 border-sage-200">
              <CheckCircle className="w-10 h-10 animate-bounce" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-sage-600 font-bold block">
                APPOINTMENT RESERVED
              </span>
              <h2 className="text-3xl font-heading text-charcoal-800 font-bold">
                Thank You, {formData.fullName.split(" ")[0]}!
              </h2>
              <p className="text-sm text-charcoal-700 max-w-md mx-auto font-light leading-relaxed">
                We have registered your preference. A coordinator from our clinic will call or SMS you at{" "}
                <span className="font-bold text-sage-800">{formData.phone}</span> shortly to finalize your slot.
              </p>
            </div>

            {/* Summarized Details */}
            <div className="bg-cream-50 border border-sage-200/50 p-5 rounded-2xl text-left max-w-md mx-auto space-y-3">
              <h4 className="font-heading text-sm font-bold text-sage-800 uppercase tracking-wider pb-2 border-b border-sage-200/50 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-sage-600" />
                Preference Breakdown
              </h4>
              <div className="grid grid-cols-2 gap-y-2 text-xs">
                <span className="text-charcoal-700 font-medium">Treatment:</span>
                <span className="text-charcoal-900 font-semibold text-right">{selectedService?.title}</span>

                <span className="text-charcoal-700 font-medium">Preferred Date:</span>
                <span className="text-charcoal-900 font-semibold text-right">{formData.date}</span>

                <span className="text-charcoal-700 font-medium">Preferred Time:</span>
                <span className="text-charcoal-900 font-semibold text-right">{formData.time}</span>

                {selectedService?.price && (
                  <>
                    <span className="text-charcoal-700 font-medium">Estimated cost:</span>
                    <span className="text-sage-800 font-bold text-right">{selectedService.price}</span>
                  </>
                )}
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  setSubmitSuccess(false);
                  setFormData({
                    fullName: "",
                    phone: "",
                    email: "",
                    serviceId: SERVICES[0].id,
                    date: "",
                    time: "",
                    notes: "",
                  });
                }}
                className="px-6 py-3 bg-sage-700 hover:bg-sage-800 text-cream-50 font-medium text-sm rounded-lg shadow-xs transition"
                id="book-another-btn"
              >
                Schedule Another Preference
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById("home");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-6 py-3 bg-transparent hover:bg-sage-100 text-sage-800 font-medium text-sm rounded-lg border border-sage-600/50 transition"
              >
                Return to Homepage
              </button>
            </div>
          </div>
        ) : (
          /* Normal State: Form */
          <div
            className={`bg-sage-700 text-cream-50 rounded-[40px] p-8 sm:p-12 shadow-2xl relative overflow-hidden transition-transform duration-300 ${
              shake ? "animate-shake border border-red-400" : "border border-sage-700/10"
            }`}
            id="booking-form-container"
          >
            {/* Absolute background accent */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full pointer-events-none" />

            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-70 text-cream-100">
                Book Your Visit
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading text-white tracking-tight">
                Request a Consultation
              </h2>
              <p className="text-xs sm:text-sm text-cream-100/80 font-light leading-relaxed">
                Fill in your parameters and service preference below to register your provisional appointment.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6" id="booking-form">
              {/* Row 1: Personal Parameters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="fullName" className="text-[10px] uppercase tracking-widest font-bold opacity-70 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    Full Name <span className="text-blush-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Zainab Shah"
                      className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:border-white/50 text-white placeholder-white/40 transition ${
                        errors.fullName ? "border-red-400" : "border-white/20"
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-red-300 text-[10px] font-medium flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="phone" className="text-[10px] uppercase tracking-widest font-bold opacity-70 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    Phone Number <span className="text-blush-600">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 03030008483"
                    className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:border-white/50 text-white placeholder-white/40 transition ${
                      errors.phone ? "border-red-400" : "border-white/20"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-300 text-[10px] font-medium flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2: Email & Service */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email (Optional) */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="email" className="text-[10px] uppercase tracking-widest font-bold opacity-70 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    Email Address <span className="text-[9px] opacity-60 font-normal lowercase">(optional)</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. patient@example.com"
                    className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:border-white/50 text-white placeholder-white/40 transition ${
                      errors.email ? "border-red-400" : "border-white/20"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-300 text-[10px] font-medium flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.email}
                    </p>
                  )}
                </div>

                {/* Service Selection */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="serviceId" className="text-[10px] uppercase tracking-widest font-bold opacity-70 flex items-center gap-1.5">
                    <Clipboard className="w-3.5 h-3.5" />
                    Dermatology Service <span className="text-blush-600">*</span>
                  </label>
                  <select
                    id="serviceId"
                    name="serviceId"
                    value={formData.serviceId}
                    onChange={handleChange}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:border-white/50 text-white placeholder-white/40 transition appearance-none"
                  >
                    {SERVICES.map((srv) => (
                      <option key={srv.id} value={srv.id} className="text-charcoal-800 bg-white">
                        {srv.title} {srv.price ? `(${srv.price})` : ""}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 3: Date & Time Picker */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Preferred Date */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="date" className="text-[10px] uppercase tracking-widest font-bold opacity-70 flex items-center gap-1.5">
                    <CalendarDays className="w-3.5 h-3.5" />
                    Preferred Date <span className="text-blush-600">*</span>
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    min={getMinDate()}
                    max={getMaxDate()}
                    value={formData.date}
                    onChange={handleChange}
                    className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:border-white/50 text-white placeholder-white/40 transition ${
                      errors.date ? "border-red-400" : "border-white/20"
                    }`}
                  />
                  {errors.date && (
                    <p className="text-red-300 text-[10px] font-medium flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.date}
                    </p>
                  )}
                </div>

                {/* Preferred Time Slot */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="time" className="text-[10px] uppercase tracking-widest font-bold opacity-70 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Preferred Time Slot <span className="text-blush-600">*</span>
                  </label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:border-white/50 text-white placeholder-white/40 transition ${
                      errors.time ? "border-red-400" : "border-white/20"
                    }`}
                  >
                    <option value="" className="text-charcoal-800 bg-white">-- Choose a slot --</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot} className="text-charcoal-800 bg-white">
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.time && (
                    <p className="text-red-300 text-[10px] font-medium flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.time}
                    </p>
                  )}
                </div>
              </div>

              {/* Notes / Special Instructions */}
              <div className="space-y-1.5 text-left">
                <label htmlFor="notes" className="text-[10px] uppercase tracking-widest font-bold opacity-70">
                  Special Skin Notes / Medical Concerns <span className="text-[9px] opacity-60 font-normal lowercase">(optional)</span>
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Tell us if you have any skin allergies, active conditions, or preferences..."
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:border-white/50 text-white placeholder-white/40 transition"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-4 text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blush-600 text-charcoal-800 font-bold py-4 rounded-xl shadow-lg hover:bg-blush-500 uppercase tracking-widest text-xs transition-all duration-300 hover:scale-[1.01] active:scale-98 disabled:opacity-75 disabled:pointer-events-none cursor-pointer"
                  id="submit-booking-btn"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-charcoal-800" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Verifying Availability...
                    </span>
                  ) : (
                    "Confirm Appointment Preference"
                  )}
                </button>
                <p className="text-[10px] text-cream-100/60 font-light mt-3">
                  ⚠️ Submitted requests are provisional. A clinic representative will call/SMS to confirm exact timings within 2 hours.
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
