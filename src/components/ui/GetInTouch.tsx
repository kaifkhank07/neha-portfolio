"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Reveal from "../animation/Reveal";

const IMAGE_CHANGE_INTERVAL_MS = 1000;

const CONTACT_CONTENT = {
  leftText: "get in",
  rightText: "touch",
  images: [
    { src: "/Images/Arunachal Pradesh.jpg", alt: "Get in touch visual 1" },
    { src: "/Images/Assam.jpg", alt: "Get in touch visual 2" },
    { src: "/Images/Delhi.jpg", alt: "Get in touch visual 3" },
    { src: "/Images/Kerala.jpg", alt: "Get in touch visual 4" },
    { src: "/Images/West Bengal.jpg", alt: "Get in touch visual 5" },
  ],
} as const;

export default function GetInTouch() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (CONTACT_CONTENT.images.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CONTACT_CONTENT.images.length);
    }, IMAGE_CHANGE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  const textClassName =
    "whitespace-nowrap font-funnel-semibold text-[44px] leading-[0.88] tracking-[-0.038em] text-[#ECE8DF] min-[375px]:text-[52px] sm:text-[90px] md:text-[110px] lg:text-[130px] xl:text-[170px] min-[1400px]:text-[180px] 2xl:text-[200px]";

  return (
    <section
      id="contact"
      aria-label="Get in touch"
      className="w-full scroll-mt-16 overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:py-16"
    >
      <Reveal>
        <div className="mx-auto grid w-full max-w-8xl grid-cols-1 items-center justify-items-center gap-6 sm:grid-cols-3 sm:gap-4 3xl:max-w-[1450px]">
          <span className={`${textClassName} sm:justify-self-start`}>
            {CONTACT_CONTENT.leftText}
          </span>

          <div className="relative aspect-square w-full overflow-hidden rounded-[4px] sm:aspect-[5/4] sm:w-[168px] sm:justify-self-center md:w-[205px] lg:w-[264px] xl:w-[330px] 2xl:w-[375px]">
            {CONTACT_CONTENT.images.map((image, index) => (
              <Image
                key={`${image.src}-${index}`}
                src={image.src}
                alt={image.alt}
                fill
                priority={index === 0}
                aria-hidden={index !== activeIndex}
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 168px, (max-width: 1024px) 205px, (max-width: 1280px) 264px, (max-width: 1536px) 330px, 375px"
                className={`object-cover transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${index === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
              />
            ))}
          </div>

          <span className={`${textClassName} sm:justify-self-end`}>
            {CONTACT_CONTENT.rightText}
          </span>
        </div>
      </Reveal>
    </section>
  );
}
