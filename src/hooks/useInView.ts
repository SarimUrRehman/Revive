import { useEffect, useRef, useState } from "react";

export function useInView(options?: IntersectionObserverInit) {
  const [isInView, setIsInView] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const currentElement = elementRef.current;
    if (!currentElement) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        // Once it's in view, we can stop observing if we want the fade-in to persist
        observer.unobserve(currentElement);
      }
    }, options || { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    observer.observe(currentElement);

    return () => {
      if (currentElement && !isInView) {
        observer.unobserve(currentElement);
      }
    };
  }, [isInView, options]);

  return [elementRef, isInView] as const;
}
