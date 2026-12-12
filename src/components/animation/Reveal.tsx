"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  start?: string;
  once?: boolean;
}

export default function Reveal({
  children,
  className,
  delay = 0,
  duration = 1,
  yOffset = 40,
  start = "top 85%",
  once = true,
}: RevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        {
          y: yOffset,
          opacity: 0,
          willChange: "transform, opacity",
        },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          ease: "power3.out",
          clearProps: "transform,opacity,willChange",
          scrollTrigger: {
            trigger: el,
            start,
            once,
            toggleActions: once ? "play none none none" : "play none none reverse",
          },
        }
      );
    });

    return () => mm.revert();
  }, [delay, duration, once, start, yOffset]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
