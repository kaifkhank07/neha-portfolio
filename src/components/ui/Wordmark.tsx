"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

interface WordmarkProps {
  text?: string;
  as?: "h1" | "p" | "span";
  className?: string;
  ariaHidden?: boolean;
}

export default function Wordmark({
  text = "neha gurnalkar",
  as: Component = "p",
  className = "",
  ariaHidden = false,
}: WordmarkProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  const wordmarkClassName = [
    "whitespace-nowrap font-funnel-semibold text-[44px] leading-[0.88] tracking-[-0.038em] text-[#ECE8DF] min-[375px]:text-[52px] sm:text-[90px] md:text-[110px] lg:text-[150px] xl:text-[188px] min-[1400px]:text-[210px] 2xl:text-[222px] overflow-hidden pt-[0.06em] -mt-[0.06em] pb-[0.14em] -mb-[0.14em]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  useEffect(() => {
    const wrapperEl = wrapperRef.current;
    const lineEl = lineRef.current;
    if (!wrapperEl || !lineEl) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.fromTo(
        lineEl,
        {
          yPercent: 115,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power4.out",
          clearProps: "transform,opacity",
          paused: true,
        }
      );

      ScrollTrigger.create({
        trigger: wrapperEl,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (self.isActive) {
            tween.play();
            self.kill();
          }
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <Component
      ref={wrapperRef as React.RefObject<HTMLHeadingElement & HTMLParagraphElement & HTMLSpanElement>}
      aria-hidden={ariaHidden || undefined}
      className={wordmarkClassName}
    >
      <span ref={lineRef} className="inline-block will-change-transform">
        {text}
      </span>
    </Component>
  );
}
