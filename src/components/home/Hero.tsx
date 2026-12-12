import Wordmark from "@/components/ui/Wordmark";
import { INFO } from "@/data/info";

const HERO_CONTENT = {
  title: INFO.name,
  description:
    "i design strategic brand identities that help small businesses and startups stand out and connect with their customers.",
} as const;

export default function Hero() {
  const descriptionClassName =
    "col-span-12 max-w-[44ch] font-funnel-medium text-[14px] leading-[1.3] tracking-[-0.015em] text-[#ACA9A2] sm:text-[18px] md:col-start-8 md:col-span-5 md:max-w-none md:text-[16px] md:leading-[1.28] lg:text-[18px] xl:text-[20px] 2xl:text-[22px]";

  return (
    <section
      aria-label="Hero"
      className="w-full px-4 sm:px-6 py-6 sm:py-8 lg:py-12 overflow-hidden"
    >
      <div className="w-full max-w-8xl 3xl:max-w-[1450px] mx-auto grid grid-cols-12 gap-4 sm:gap-5 md:gap-6">
        <Wordmark
          as="h1"
          text={HERO_CONTENT.title}
          className="col-span-12 sm:text-center"
        />

        <p className={descriptionClassName}>{HERO_CONTENT.description}</p>
      </div>
    </section>
  );
}
