import Link from "next/link";
import Wordmark from "@/components/ui/Wordmark";
import { INFO } from "@/data/info";

const CONTACT_ORDER = ["email", "address", "mobile"] as const;

const CONTACT_META: Record<
  (typeof CONTACT_ORDER)[number],
  { label: string; buildHref: ((value: string) => string) | null }
> = {
  email: {
    label: "email:",
    buildHref: (value) => `mailto:${value}`,
  },
  address: {
    label: "based in:",
    buildHref: null,
  },
  mobile: {
    label: "contact:",
    buildHref: (value) => `tel:${value.replace(/\s+/g, "")}`,
  },
};

const FOOTER_CONTENT = {
  contactInfo: CONTACT_ORDER.flatMap((key) => {
    const item = INFO.contact.find((entry) => entry.name === key);
    if (!item) return [];
    const meta = CONTACT_META[key];
    return [
      {
        label: meta.label,
        value: item.value,
        href: meta.buildHref ? meta.buildHref(item.value) : null,
      },
    ];
  }),
  menu: {
    title: "pages",
    links: [
      { label: "home", href: "/" },
      { label: "about", href: "/#about" },
      { label: "work", href: "/#work" },
    ],
  },
  socials: {
    title: "socials",
    links: INFO.social,
  },
  wordmark: INFO.name,
  copyright: `© 2026 ${INFO.name.replace(/\s+/g, "")}. all rights reserved`,
} as const;

export default function Footer() {
  const infoTextClassName =
    "font-funnel-regular text-[14px] leading-[1.35] tracking-[-0.01em] text-[#ECE8DF] sm:text-[16px] lg:text-[20px]";

  const groupTitleClassName =
    "font-funnel-medium text-[13px] leading-none tracking-[-0.01em] text-[#ACA9A2] sm:text-[15px] lg:text-[18px]";

  const navLinkClassName =
    "font-funnel-medium text-[14px] leading-none tracking-[-0.01em] text-[#ECE8DF] transition-opacity duration-200 hover:opacity-70 sm:text-[16px] lg:text-[20px]";

  return (
    <footer className="w-full bg-[#141414] px-4 pt-10 sm:px-6 sm:pt-12 lg:pt-16">
      <div className="w-full max-w-8xl 3xl:max-w-[1450px] mx-auto">
        {/* Top Row: Contact Details & Link Columns */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-2.5 sm:gap-3">
            {FOOTER_CONTENT.contactInfo.map((item) => (
              <p key={item.label} className={infoTextClassName}>
                <span>{item.label} </span>
                {item.href ? (
                  <a
                    href={item.href}
                    className="transition-opacity duration-200 hover:opacity-70"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span>{item.value}</span>
                )}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            <div className="flex flex-col gap-3">
              <h2 className={groupTitleClassName}>
                {FOOTER_CONTENT.menu.title}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {FOOTER_CONTENT.menu.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={navLinkClassName}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className={groupTitleClassName}>
                {FOOTER_CONTENT.socials.title}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {FOOTER_CONTENT.socials.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.value}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={navLinkClassName}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Full-Width Wordmark */}
        <div className="w-full overflow-hidden pt-10 pb-2 sm:pt-14 sm:pb-3 lg:pt-16">
          <Wordmark
            as="p"
            text={FOOTER_CONTENT.wordmark}
            ariaHidden
            className="text-center"
          />
        </div>

        {/* Bottom Copyright Bar */}
        <div className="w-full py-4 sm:py-5 border-t border-[#262626]">
          <p className="font-funnel-regular text-center sm:text-left text-[12px] leading-none tracking-[-0.01em] text-[#ACA9A2] sm:text-[14px] lg:text-[16px]">
            {FOOTER_CONTENT.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
