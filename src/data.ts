import { ClinicConfig, Service, Doctor, Testimonial, StatItem } from "./types";

export const CLINIC_DATA: ClinicConfig = {
  name: "Revive",
  category: "Dermatologist / Skin Care Clinic",
  address: "Plot#102, Shop#1, Imperial Residency, Siraj ud-Daulah Rd, Bahadurabad Bahadur Yar Jang CHS, Karachi, 79001, Pakistan",
  contact: "0303-0008483",
  contactFormatted: "+92 303 0008483",
  rating: 4.6,
  reviewCount: 93,
  hours: [
    { days: "Monday - Saturday", time: "11:00 AM - 08:00 PM" },
    { days: "Sunday", time: "Closed (By Appointment Only)" }
  ],
  // Precise Google Maps Embed centered on Bahadurabad area, Karachi, Pakistan
  mapIframeUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.4674902127264!2d67.06526131154564!3d24.882046877819198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33efb297b6ec7%3A0xc3b9941a87e0b5db!2sSiraj%20ud%20Daulah%20Rd%2C%20Bahadurabad%20Bahadur%20Yar%20Jang%20CHS%20Karachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
};

export const SERVICES: Service[] = [
  {
    id: "acne-treatment",
    title: "Advanced Acne Treatment",
    description: "Multi-layered medical acne therapies targeting deep root causes, balancing sebum, and clearing skin blemishes permanently.",
    iconName: "Sparkles",
    benefits: [
      "Clinical grade deep-pore extractions",
      "Custom salicylic and glycolic formulations",
      "Post-treatment soothing hydration therapy",
      "Prevents future breakouts and scarring"
    ],
    duration: "45 - 60 mins",
    price: "Rs. 4,500"
  },
  {
    id: "anti-aging-botox",
    title: "Anti-Aging & Botox",
    description: "Premium wrinkle relaxation and volume restoration using FDA-approved injectables to reveal a naturally youthful, refreshed expression.",
    iconName: "ShieldAlert", // Standard icons, will map nicely in React
    benefits: [
      "FDA-approved premium injectables",
      "Virtually painless microscopic needles",
      "Precise natural-looking wrinkle reduction",
      "Zero downtime with results in 3-5 days"
    ],
    duration: "30 mins",
    price: "Rs. 18,000"
  },
  {
    id: "chemical-peels",
    title: "Medical Chemical Peels",
    description: "Dermatological exfoliation treatments that accelerate cellular turnover to diminish pigmentation, sun damage, and rough textures.",
    iconName: "Layers",
    benefits: [
      "Gentle shedding of dead skin layers",
      "Reduces dark spots & hyperpigmentation",
      "Stimulates natural collagen production",
      "Restores natural skin luminosity"
    ],
    duration: "40 mins",
    price: "Rs. 6,000"
  },
  {
    id: "laser-hair-removal",
    title: "Laser Hair Removal",
    description: "Pain-free, state-of-the-art laser cooling technology to permanently eliminate unwanted hair across all skin types safely.",
    iconName: "Zap",
    benefits: [
      "Triple-wavelength medical laser technology",
      "Integrated instant-cooling skin guard",
      "Permanent reduction in hair thickness",
      "Safe for sensitive facial and body areas"
    ],
    duration: "15 - 45 mins",
    price: "Rs. 8,000"
  },
  {
    id: "skin-whitening-brightening",
    title: "Skin Brightening & Glow",
    description: "Intense botanical and medical infusions loaded with high-potency Vitamin C and glutathione to brighten lackluster skin complexions.",
    iconName: "Sun",
    benefits: [
      "Deep antioxidant serum infusion",
      "Reverses dullness caused by air pollution",
      "Blocks excess melanin synthesis pathways",
      "Immediate, noticeable glass-skin glow"
    ],
    duration: "50 mins",
    price: "Rs. 7,500"
  },
  {
    id: "prp-hair-treatment",
    title: "PRP Hair Rejuvenation",
    description: "Autologous Platelet-Rich Plasma therapy using your body's natural growth factors to arrest hair fall and awaken dormant follicles.",
    iconName: "Flame",
    benefits: [
      "Natural healing without artificial chemicals",
      "Triggers inactive follicles to regrow",
      "Increases density and hair strand caliber",
      "Performed by certified clinical specialists"
    ],
    duration: "60 mins",
    price: "Rs. 12,000"
  },
  {
    id: "mole-tag-removal",
    title: "Mole & Skin Tag Removal",
    description: "Quick, hygienic, and scar-free removal of unwanted benign lesions and tags using precise radiofrequency and electrocautery.",
    iconName: "CheckCircle",
    benefits: [
      "Completed in a single outpatient session",
      "Under local cooling anesthesia for comfort",
      "Minimal tissue damage with no stitches",
      "Pristine, scar-free healing outcomes"
    ],
    duration: "20 mins",
    price: "Rs. 3,500"
  },
  {
    id: "bridal-skin-packages",
    title: "Bridal Skin Glow Package",
    description: "A meticulously curated multi-session skin transformation timeline designed to make you look breathtakingly luminous on your special day.",
    iconName: "Heart",
    benefits: [
      "Comprehensive skin assessment & timeline",
      "Combination of oxygen peel and hydra-glow",
      "Calming anti-stress botanical face masks",
      "Includes premium take-home recovery care"
    ],
    duration: "3 Sessions",
    price: "Rs. 25,000"
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: "dr-ayesha",
    name: "Dr. Ayesha Khan",
    role: "Lead Consultant Dermatologist",
    qualifications: ["MBBS", "FCPS (Dermatology)", "Member of Pakistan Association of Dermatologists (PAD)"],
    bio: "Dr. Ayesha Khan is a highly respected clinical and aesthetic dermatologist with over 12 years of clinical excellence. She completed her specialized dermatology residency at JPMC Karachi and has trained extensively in advanced laser medicine and facial aesthetics in Europe. Dr. Ayesha is deeply committed to delivering clean, natural, and scientifically proven skin transformations.",
    specialty: "Clinical Dermatology, Laser Therapies & Advanced Aesthetics",
    image: "/src/assets/images/doctor_portrait_1783424241708.jpg"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    name: "Saba Murtaza",
    rating: 5,
    text: "I was struggling with severe adult cystic acne for years. Dr. Ayesha was so reassuring and structured a clear 3-month treatment plan. My face is completely clear now and I have my confidence back! The clinic is absolute luxury and incredibly clean.",
    date: "June 14, 2026",
    service: "Advanced Acne Treatment",
    verified: true
  },
  {
    id: "rev-2",
    name: "Muhammad Bilal",
    rating: 5,
    text: "Excellent service! Visited for mole removal on Siraj ud-Daulah road. The procedure was done in 15 minutes, absolutely painless, and healed with zero scarring. Highly recommend them to anyone looking for professional skin care in Bahadurabad.",
    date: "May 29, 2026",
    service: "Mole & Skin Tag Removal",
    verified: true
  },
  {
    id: "rev-3",
    name: "Zainab Shah",
    rating: 4,
    text: "Got their Bridal Skin Glow package before my wedding. The results were amazing, my skin felt so hydrated and literally glowing. Took off one star only because the weekend slot was fully booked, but the staff managed to accommodate me on short notice. Fantastic care!",
    date: "June 22, 2026",
    service: "Bridal Skin Glow Package",
    verified: true
  },
  {
    id: "rev-4",
    name: "Farhan Ahmed",
    rating: 5,
    text: "Had severe hair thinning on top. Opted for their PRP Hair Treatment. After 3 sessions, I can see significant baby hair growth and much less hair fall. It's a clean, medically sterile clinic that feels like a premium spa. Dr. Ayesha is highly professional.",
    date: "April 18, 2026",
    service: "PRP Hair Rejuvenation",
    verified: true
  }
];

export const STATS: StatItem[] = [
  {
    id: "stat-1",
    label: "Years of Excellence",
    value: 12,
    suffix: "+",
    description: "Of medical and aesthetic practice",
    iconName: "Award"
  },
  {
    id: "stat-2",
    label: "Happy Patients Treated",
    value: 10500,
    suffix: "+",
    description: "Documented successful recoveries",
    iconName: "Users"
  },
  {
    id: "stat-3",
    label: "Clinical Hygiene Rating",
    value: 100,
    suffix: "%",
    description: "Sterile surgical-grade environments",
    iconName: "Heart"
  },
  {
    id: "stat-4",
    label: "Certified Treatments",
    value: 25,
    suffix: "+",
    description: "Modern laser & aesthetic protocols",
    iconName: "Activity"
  }
];
