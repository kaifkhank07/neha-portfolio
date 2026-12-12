"use client";

import Image from "next/image";
import { useState } from "react";

const WORK_CONTENT = {
  heading: "selected work",
  categories: [
    "all",
    "brand strategy",
    "visual identity",
    "art direction",
    "packaging",
    "digital",
  ],
  projects: [
    {
      id: "not-far",
      title: "not far",
      subtitle: "website design",
      image: "/Images/Kerala.jpg",
      alt: "Not Far project showcase",
      categories: ["visual identity", "art direction", "digital"],
    },
    {
      id: "rootyn",
      title: "rootyn",
      subtitle: "website design",
      image: "/Images/Assam.jpg",
      alt: "Rootyn project showcase",
      categories: ["brand strategy", "visual identity", "digital"],
    },
    {
      id: "aranya",
      title: "aranya",
      subtitle: "brand identity & packaging",
      image: "/Images/West Bengal.jpg",
      alt: "Aranya project showcase",
      categories: ["brand strategy", "packaging", "visual identity"],
    },
    {
      id: "solis",
      title: "solis studio",
      subtitle: "art direction",
      image: "/Images/Arunachal Pradesh.jpg",
      alt: "Solis Studio project showcase",
      categories: ["art direction", "packaging", "digital"],
    },
  ],
} as const;

type WorkCategory = (typeof WORK_CONTENT.categories)[number];

export default function ExploreWork() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("all");

  const filteredProjects =
    activeCategory === "all"
      ? WORK_CONTENT.projects
      : WORK_CONTENT.projects.filter((project) =>
        (project.categories as readonly string[]).includes(activeCategory)
      );

  const headingClassName =
    "whitespace-nowrap font-funnel-semibold text-[48px] leading-[0.88] tracking-[-0.038em] text-[#ECE8DF] min-[375px]:text-[56px] sm:text-center sm:text-[98px] md:text-[120px] lg:text-[164px] xl:text-[206px] min-[1400px]:text-[228px] 2xl:text-[240px]";

  const cardTitleClassName =
    "font-funnel-medium text-[16px] leading-[1.2] tracking-[-0.015em] text-[#ECE8DF] sm:text-[20px] lg:text-[24px]";

  const cardSubtitleClassName =
    "font-funnel-regular text-[13px] leading-[1.2] tracking-[-0.01em] text-[#ACA9A2] sm:text-[16px]";

  return (
    <section
      id="work"
      aria-label="Selected work"
      className="w-full px-4 sm:px-6 py-6 sm:py-8 lg:py-12 overflow-hidden"
    >
      <div className="w-full max-w-8xl 3xl:max-w-[1450px] mx-auto space-y-4 sm:space-y-6">
        {/* <h2 className={headingClassName}>{WORK_CONTENT.heading}</h2> */}

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-5"
        >
          {WORK_CONTENT.categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer font-funnel-medium text-[14px] leading-none tracking-[-0.01em] transition-colors duration-200 sm:text-[18px] lg:text-[24px] ${isActive
                  ? "text-[#ECE8DF]"
                  : "text-[#ACA9A2] hover:text-[#ECE8DF]"
                  }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 gap-x-4 gap-y-8 md:grid-cols-2 md:gap-y-10 lg:gap-x-6">
          {filteredProjects.map((project) => (
            <article key={project.id} className="group">
              <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[4px] bg-[#1E1E1E]">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <h3 className={cardTitleClassName}>{project.title}</h3>
              <p className={cardSubtitleClassName}>{project.subtitle}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
