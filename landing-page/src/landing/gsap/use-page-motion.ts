"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function usePageMotion() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    // Respect user's reduced-motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // Gentle entrance for primary hero text
      gsap.from(".motion-hero-title", {
        opacity: 0,
        y: 16,
        duration: 0.6,
        ease: "power2.out",
      });

      gsap.from(".motion-hero-desc", {
        opacity: 0,
        y: 12,
        duration: 0.6,
        delay: 0.15,
        ease: "power2.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return { containerRef };
}
