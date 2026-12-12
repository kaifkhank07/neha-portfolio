"use client";

import gsap from "gsap";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = {
  brand: { label: "Neha", href: "/" },
  work: { label: "work", href: "#work" },
  about: { label: "about me", href: "#about" },
  contact: { label: "start a project", href: "#contact" },
} as const;

const MOBILE_NAV_ITEMS = [
  NAV_LINKS.work,
  NAV_LINKS.about,
  NAV_LINKS.contact,
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  const linkClassName =
    "font-funnel-medium text-[14px] sm:text-[20px] lg:text-[24px] leading-none tracking-[-0.01em] text-[#F6F4F0] transition-opacity duration-200 hover:opacity-70";

  // Smooth initial navbar entrance on mount
  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(navEl, {
        y: -12,
        duration: 0.55,
        ease: "power3.out",
        clearProps: "transform",
      });
    });

    mm.add("(min-width: 768px)", () => {
      setIsOpen(false);
    });

    return () => mm.revert();
  }, []);

  // Smooth GSAP open/close animation for the mobile dropdown menu
  useEffect(() => {
    const menuEl = menuRef.current;
    if (!menuEl) return;

    const links = menuEl.querySelectorAll<HTMLElement>("[data-mobile-link]");

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      gsap.set(menuEl, { height: 0, autoAlpha: 0 });
      gsap.set(links, { y: 10, opacity: 0 });
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gsap.killTweensOf([menuEl, ...links]);

    if (prefersReducedMotion) {
      gsap.set(menuEl, {
        height: isOpen ? "auto" : 0,
        autoAlpha: isOpen ? 1 : 0,
      });
      gsap.set(links, { y: 0, opacity: isOpen ? 1 : 0 });
      return;
    }

    const tl = gsap.timeline();

    if (isOpen) {
      gsap.set(menuEl, { visibility: "visible" });
      tl.to(menuEl, {
        height: "auto",
        opacity: 1,
        duration: 0.42,
        ease: "power3.out",
      }).fromTo(
        links,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.34,
          stagger: 0.06,
          ease: "power3.out",
        },
        "-=0.26"
      );
    } else {
      tl.to(links, {
        y: -8,
        opacity: 0,
        duration: 0.18,
        stagger: 0.03,
        ease: "power2.in",
      }).to(
        menuEl,
        {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power3.inOut",
          onComplete: () => {
            gsap.set(menuEl, { visibility: "hidden" });
          },
        },
        "-=0.08"
      );
    }

    return () => {
      tl.kill();
    };
  }, [isOpen]);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#141414]">
      <nav
        ref={navRef}
        aria-label="Primary"
        className="mx-auto w-full max-w-8xl px-4 py-3.5 sm:px-6 md:py-4 3xl:max-w-[1450px]"
      >
        {/* Desktop & Tablet Layout (matches 12-column hero alignment) */}
        <div className="hidden md:grid md:grid-cols-12 md:items-center md:gap-4">
          <div className="col-span-7 grid grid-cols-2 items-center">
            <div className="justify-self-start">
              <Link href={NAV_LINKS.brand.href} className={linkClassName}>
                {NAV_LINKS.brand.label}
              </Link>
            </div>
            <div className="justify-self-start">
              <Link href={NAV_LINKS.work.href} className={linkClassName}>
                {NAV_LINKS.work.label}
              </Link>
            </div>
          </div>

          <div className="col-span-5 flex items-center justify-between">
            <Link href={NAV_LINKS.about.href} className={linkClassName}>
              {NAV_LINKS.about.label}
            </Link>
            <Link href={NAV_LINKS.contact.href} className={linkClassName}>
              {NAV_LINKS.contact.label}
            </Link>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="flex items-center justify-between md:hidden">
          <Link href={NAV_LINKS.brand.href} className={linkClassName}>
            {NAV_LINKS.brand.label}
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="font-funnel-medium text-[14px] leading-none tracking-[-0.01em] text-[#F6F4F0] transition-opacity duration-200 hover:opacity-70"
          >
            {isOpen ? "close" : "menu"}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          ref={menuRef}
          id="mobile-nav-menu"
          aria-hidden={!isOpen}
          className="h-0 overflow-hidden opacity-0 invisible md:hidden"
        >
          <div className="mt-4 flex flex-col gap-3 border-t border-[#262626] pt-4">
            {MOBILE_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                data-mobile-link
                href={item.href}
                tabIndex={isOpen ? 0 : -1}
                onClick={() => setIsOpen(false)}
                className={`${linkClassName} py-1`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
