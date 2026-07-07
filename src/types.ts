export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Dynamic icon from lucide-react
  benefits: string[];
  duration?: string;
  price?: string;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  qualifications: string[];
  bio: string;
  specialty: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  service: string;
  verified: boolean;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
  iconName: string;
}

export interface AppointmentData {
  fullName: string;
  phone: string;
  email: string;
  serviceId: string;
  date: string;
  time: string;
  notes: string;
}

export interface ClinicConfig {
  name: string;
  category: string;
  address: string;
  contact: string;
  contactFormatted: string;
  rating: number;
  reviewCount: number;
  hours: {
    days: string;
    time: string;
  }[];
  mapIframeUrl: string;
}
