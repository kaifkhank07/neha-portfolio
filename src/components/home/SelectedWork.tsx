import Image from "next/image";
import Link from "next/link";

interface WorkProject {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  url?: string;
}

const WORK_CONTENT: WorkProject[] = [
  {
    id: "not-far",
    title: "not far",
    subtitle: "website design",
    image: "/Images/Kerala.jpg",
    url: "#",
  },
  {
    id: "rootyn",
    title: "rootyn",
    subtitle: "website design",
    image: "/Images/Assam.jpg",
    url: "#",
  },
  {
    id: "aranya",
    title: "aranya",
    subtitle: "brand identity & packaging",
    image: "/Images/West Bengal.jpg",
    url: "#",
  },
  {
    id: "solis",
    title: "solis studio",
    subtitle: "art direction",
    image: "/Images/Arunachal Pradesh.jpg",
    url: "#",
  },
];

export default function SelectedWork() {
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
      <div className="w-full max-w-8xl 3xl:max-w-[1450px] mx-auto grid grid-cols-1 gap-x-4 gap-y-8 md:grid-cols-2 md:gap-y-10 lg:gap-x-6">
        {WORK_CONTENT.map((project) => (
          <Link href={project.url || "#"} key={project.id} className="group">
            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[4px] bg-[#1E1E1E]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <h3 className={cardTitleClassName}>{project.title}</h3>
            <p className={cardSubtitleClassName}>{project.subtitle}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
