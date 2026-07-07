import React, { useState, useEffect } from "react";
import { Award, Users, Heart, Activity } from "lucide-react";
import { STATS } from "../data";
import { useInView } from "../hooks/useInView";

// Stat Counter component to handle counting animation
interface CounterProps {
  value: number;
  suffix: string;
  trigger: boolean;
}

function StatCounter({ value, suffix, trigger }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let start = 0;
    const end = value;
    const duration = 1500; // 1.5 seconds
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function outQuad
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * (end - start) + start);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, trigger]);

  // Format numbers nicely (e.g. 10,500)
  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  return (
    <span className="font-heading text-3xl sm:text-4xl font-bold text-sage-700 tracking-tight">
      {formatNumber(count)}
      {suffix}
    </span>
  );
}

export default function WhyChooseUs() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  // Map iconName strings to actual Lucide Icon elements
  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case "Award":
        return <Award className="w-5 h-5 text-sage-700" />;
      case "Users":
        return <Users className="w-5 h-5 text-sage-700" />;
      case "Heart":
        return <Heart className="w-5 h-5 text-sage-700" />;
      case "Activity":
        return <Activity className="w-5 h-5 text-sage-700" />;
      default:
        return <Activity className="w-5 h-5 text-sage-700" />;
    }
  };

  return (
    <section
      id="why-choose-us"
      ref={ref as React.RefObject<HTMLDivElement>}
      className="py-20 bg-cream-100 relative overflow-hidden"
    >
      {/* Visual background accents */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-sage-700/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Stats Left Column */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <span className="text-xs uppercase tracking-widest font-bold text-sage-700 bg-white/60 border border-sage-700/10 px-4 py-1.5 rounded-full inline-block">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-sage-700 tracking-tight leading-none">
              Clinical Quality in a <span className="italic text-blush-600 font-normal">Boutique Sanctuary</span>
            </h2>
            <p className="text-base text-charcoal-800/80 font-light leading-relaxed">
              We stand apart because we don't treat patients like customers on an assembly line. We combine certified medical rigor with custom beauty timelines to ensure safe, natural-looking skincare upgrades.
            </p>
          </div>

          {/* Stats Grid Right Column */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              {STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="bg-white rounded-[32px] p-6 sm:p-8 border border-sage-700/5 shadow-xs hover:shadow-md transition-all duration-300 flex items-start gap-5 text-left"
                  id={`stat-card-${stat.id}`}
                >
                  <div className="w-10 h-10 rounded-full bg-cream-100 flex items-center justify-center shrink-0 text-sage-700">
                    {getStatIcon(stat.iconName)}
                  </div>
                  <div className="space-y-1">
                    <div className="block">
                      <StatCounter
                        value={stat.value}
                        suffix={stat.suffix}
                        trigger={isInView}
                      />
                    </div>
                    <h4 className="font-heading text-base font-bold text-sage-700">
                      {stat.label}
                    </h4>
                    <p className="text-xs text-charcoal-800/70 font-light leading-relaxed">
                      {stat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
