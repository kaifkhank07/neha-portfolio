"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Reveal from "../animation/Reveal";
import { INFO } from "@/data/info";

gsap.registerPlugin(ScrollTrigger);

const INTRO_CONTENT = {
  body: "I'm Neha Gurnalkar, a Visual and Creative Designer based in Pune, Maharashtra. I work with small business owners and startup founders to create impactful visual identities and creative experiences that help position their brands as the premium choice in their market.",
  image: INFO.image,
  columns: [
    {
      label: "why work with me",
      text: "you'll find me turning ideas into meaningful visual experiences. i enjoy exploring creative directions, experimenting with layouts, playing with typography, and finding the right visual language for every brand. i believe good design is not just about looking beautiful; it's about communicating the right message.",
    },
    {
      label: "my design philosophy",
      text: "i believe great design comes from understanding people, brands, and their goals. i combine creativity with strategic thinking to create designs that feel thoughtful, visually engaging, and memorable. for me, every project is an opportunity to learn, experiment, and create something meaningful.",
    },
  ],
} as const;

const INTRO_WORDS = INTRO_CONTENT.body.split(" ");

export default function Intro() {
  const bodyRef = useRef<HTMLParagraphElement>(null);

  const bodyClassName =
    "col-span-12 font-funnel-medium text-[22px] leading-[1.18] tracking-[-0.025em] text-[#ECE8DF] min-[375px]:text-[25px] sm:text-[32px] sm:leading-[1.16] md:text-[38px] lg:text-[52px] lg:leading-[1.14] xl:text-[60px] 2xl:text-[70px]";

  const detailLabelClassName =
    "font-funnel-medium text-[13px] leading-none tracking-[-0.01em] text-[#ACA9A2] sm:text-[15px] xl:text-[15px] 2xl:text-[18px]";

  const detailBodyClassName =
    "font-funnel-medium text-[15px] leading-[1.24] tracking-[-0.018em] text-[#ECE8DF] sm:text-[16px] lg:text-[16px] lg:leading-[1.2] xl:text-[20px] 2xl:text-[23px]";

  useEffect(() => {
    const bodyEl = bodyRef.current;
    if (!bodyEl) return;

    const words = bodyEl.querySelectorAll<HTMLElement>("[data-intro-word]");
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        words,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: bodyEl,
            start: "top 82%",
            end: "bottom 45%",
            scrub: 0.4,
          },
        }
      );
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(words, { opacity: 1 });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      aria-label="About"
      className="w-full px-4 sm:px-6 py-6 sm:py-8 lg:py-24 overflow-hidden"
    >
      <div className="w-full max-w-8xl 3xl:max-w-[1450px] mx-auto space-y-10 sm:space-y-14 lg:space-y-20">
        <p ref={bodyRef} className={bodyClassName}>
          {INTRO_WORDS.map((word, index) => (
            <span key={`${word}-${index}`}>
              <span data-intro-word className="opacity-20">
                {word}
              </span>
              {index < INTRO_WORDS.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        <Reveal>
          <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
            <div className="">
              <div className="relative aspect-square w-full overflow-hidden rounded-[4px] sm:max-w-[260px] md:max-w-[280px] lg:mx-auto lg:aspect-[11/12] lg:max-w-[248px] xl:max-w-[300px] 2xl:max-w-[345px]">
                <Image
                  src={INTRO_CONTENT.image}
                  alt="Image"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 280px, (max-width: 1280px) 248px, 345px"
                  className="object-cover grayscale"
                />
              </div>
            </div>

            <div className="">
              <h2 className={detailLabelClassName}>
                {INTRO_CONTENT.columns[0].label}
              </h2>
              <p className={detailBodyClassName}>
                {INTRO_CONTENT.columns[0].text}
              </p>
            </div>

            <div className="">
              <h2 className={detailLabelClassName}>
                {INTRO_CONTENT.columns[1].label}
              </h2>
              <p className={detailBodyClassName}>
                {INTRO_CONTENT.columns[1].text}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
