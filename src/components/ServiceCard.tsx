import { Sparkles, Layers, Zap, Sun, Flame, CheckCircle, Heart, ShieldAlert, Check } from "lucide-react";
import { Service } from "../types";

// Helper to map dynamic string name to Lucide Icon
function getServiceIcon(iconName: string) {
  switch (iconName) {
    case "Sparkles":
      return <Sparkles className="w-6 h-6 text-sage-700" />;
    case "ShieldAlert":
      return <ShieldAlert className="w-6 h-6 text-sage-700" />;
    case "Layers":
      return <Layers className="w-6 h-6 text-sage-700" />;
    case "Zap":
      return <Zap className="w-6 h-6 text-sage-700" />;
    case "Sun":
      return <Sun className="w-6 h-6 text-sage-700" />;
    case "Flame":
      return <Flame className="w-6 h-6 text-sage-700" />;
    case "CheckCircle":
      return <CheckCircle className="w-6 h-6 text-sage-700" />;
    case "Heart":
      return <Heart className="w-6 h-6 text-sage-700" />;
    default:
      return <Sparkles className="w-6 h-6 text-sage-700" />;
  }
}

interface ServiceCardProps {
  service: Service;
  onBookClick: (serviceId: string) => void;
}

export default function ServiceCard({ service, onBookClick }: ServiceCardProps) {
  return (
    <div
      className="group relative flex flex-col justify-between bg-white rounded-2xl p-6 md:p-8 border border-sage-700/5 hover:border-blush-600/40 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full"
      id={`service-card-${service.id}`}
    >
      <div>
        {/* Header Icon + Price badge */}
        <div className="flex items-center justify-between mb-5">
          <div className="w-10 h-10 rounded-full bg-cream-100 flex items-center justify-center text-sage-700 group-hover:bg-sage-700 group-hover:text-cream-50 transition-colors duration-300">
            {getServiceIcon(service.iconName)}
          </div>
          {service.price && (
            <div className="px-3 py-1 bg-cream-100 rounded-full border border-sage-700/5">
              <span className="text-xs font-bold text-sage-700">{service.price}</span>
            </div>
          )}
        </div>

        {/* Title & Desc */}
        <h3 className="font-heading text-lg font-bold text-sage-700 mb-2">
          {service.title}
        </h3>
        <p className="text-xs text-charcoal-800/70 leading-relaxed font-light mb-5">
          {service.description}
        </p>

        {/* Dynamic features / benefits */}
        <ul className="space-y-2 mb-6">
          {service.benefits.map((benefit, index) => (
            <li key={index} className="flex items-start gap-2 text-left">
              <span className="text-sage-700 font-bold text-xs shrink-0 mt-0.5">✦</span>
              <span className="text-[11px] text-charcoal-800/80 font-light leading-snug">
                {benefit}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Button Row */}
      <div className="flex items-center justify-between pt-4 border-t border-sage-700/5">
        {service.duration && (
          <span className="text-[9px] uppercase tracking-widest font-bold opacity-50 text-sage-700">
            {service.duration}
          </span>
        )}
        <button
          onClick={() => onBookClick(service.id)}
          className="text-xs font-bold text-sage-700 hover:text-blush-600 inline-flex items-center gap-1 group/btn cursor-pointer focus:outline-hidden"
          id={`service-book-btn-${service.id}`}
        >
          Book Now
          <span className="transform group-hover/btn:translate-x-1 transition-transform">
            →
          </span>
        </button>
      </div>
    </div>
  );
}
