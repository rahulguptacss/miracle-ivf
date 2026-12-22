"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Calendar,
} from "lucide-react";
import type { HeaderData } from "../../types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const socialIcons: Record<string, React.ReactNode> = {
  facebook: (
    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  ),
  instagram: (
    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
  youtube: (
    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  linkedin: (
    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  ),
};

export default function Header({ data }: { data: HeaderData }) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileSub, setOpenMobileSub] = useState<string | null>(null);

  const isLinkActive = (href: string, sublinks?: { href: string }[]) => {
    if (href === "/") return pathname === "/";
    if (sublinks) {
      return sublinks.some(
        (sub) => pathname === sub.href || pathname.startsWith(`${sub.href}/`)
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Logo fade and slide right
        tl.from(".hdr-logo", {
          x: -20,
          opacity: 0,
          duration: 0.55,
        })
          // Green top bar clip-path reveal
          .fromTo(
            ".hdr-topbar",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.65 },
            "-=0.35"
          )
          // Stagger contact info and social icons
          .from(
            ".hdr-topbar-item",
            {
              y: -6,
              opacity: 0,
              duration: 0.4,
              stagger: 0.06,
            },
            "-=0.35"
          )
          // Navigation links fade-up stagger 0.07s
          .from(
            ".hdr-nav-link",
            {
              y: 10,
              opacity: 0,
              duration: 0.45,
              stagger: 0.07,
            },
            "-=0.4"
          )
          // Appointment button mask reveal
          .fromTo(
            ".hdr-cta",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.55 },
            "-=0.35"
          );
      });
    },
    { scope: headerRef }
  );

  // Mobile drawer stagger animation
  useGSAP(
    () => {
      if (!mobileOpen) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".hdr-mobile-drawer",
          { height: 0, opacity: 0 },
          { height: "auto", opacity: 1, duration: 0.32, ease: "power3.out" }
        );
        gsap.from(".hdr-mobile-item", {
          x: -14,
          opacity: 0,
          duration: 0.3,
          stagger: 0.05,
          ease: "power3.out",
        });
      });
    },
    { scope: headerRef, dependencies: [mobileOpen] }
  );

  // Mobile nested dropdown animation
  useGSAP(
    () => {
      if (!openMobileSub) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".hdr-mobile-sub",
          { height: 0, opacity: 0 },
          { height: "auto", opacity: 1, duration: 0.28, ease: "power3.out" }
        );
        gsap.from(".hdr-mobile-sublink", {
          x: -10,
          opacity: 0,
          duration: 0.25,
          stagger: 0.05,
          ease: "power3.out",
        });
      });
    },
    { scope: headerRef, dependencies: [openMobileSub] }
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="relative flex flex-col lg:flex-row items-stretch">
        {/* Left Diagonal Logo Panel */}
        <div className="relative bg-[#F4F6EE] lg:w-[220px] xl:w-[280px] shrink-0 flex items-center justify-between lg:justify-center px-4 sm:px-6 py-2.5 lg:py-0 lg:[clip-path:polygon(0_0,88%_0,100%_100%,0_100%)] z-20">
          <Link href="/" className="hdr-logo flex items-center">
            <img
              src={data.logo_image}
              alt={data.logo_text}
              className="h-12 sm:h-14 lg:h-16 w-auto object-contain"
            />
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-xl bg-[#EEF2E6] border border-[#92A877]/40 text-[#546141] hover:bg-[#546141] hover:text-white flex items-center justify-center shadow-xs transition-all duration-200 cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            <span className="block transition-transform duration-300">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </span>
          </button>
        </div>

        {/* Right Side: Topbar + Navbar */}
        <div className="flex-1 flex flex-col min-w-0 lg:-ml-10">
          {/* Dark Olive Topbar */}
          <div className="hdr-topbar hidden lg:flex bg-[#546141] text-white text-[11px] py-2 px-4 sm:px-6 lg:pl-14 lg:pr-8 flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-3 sm:gap-5">
              <a
                href={`tel:${data.topbar.phone.replace(/\s+/g, "")}`}
                className="hdr-topbar-item inline-flex items-center gap-1.5 hover:text-[#C5D89D] transition-colors"
              >
                <Phone className="w-3 h-3" />
                <span>{data.topbar.phone}</span>
              </a>
              <span className="hdr-topbar-item hidden sm:inline text-white/35">|</span>
              <a
                href={`mailto:${data.topbar.email}`}
                className="hdr-topbar-item inline-flex items-center gap-1.5 hover:text-[#C5D89D] transition-colors"
              >
                <Mail className="w-3 h-3" />
                <span>{data.topbar.email}</span>
              </a>
              <span className="hdr-topbar-item hidden md:inline text-white/35">|</span>
              <span className="hdr-topbar-item hidden md:inline-flex items-center gap-1.5">
                <MapPin className="w-3 h-3" />
                <span>{data.topbar.address}</span>
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-3.5">
              {data.topbar.socials.map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.icon}
                  className="hdr-topbar-item text-white/90 hover:text-[#C5D89D] transition-colors"
                >
                  {socialIcons[s.icon] || s.icon[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Main Navbar (Desktop) */}
          <div className="hdr-navbar hidden lg:flex items-center justify-between gap-2 xl:gap-4 lg:pl-12 xl:pl-14 pr-4 xl:pr-8 h-14 bg-white">
            <nav className="flex items-center gap-2.5 xl:gap-5 text-[11px] xl:text-[12px] font-medium text-[#222922]">
              {data.links.map((link) => {
                const active = isLinkActive(link.href, link.sublinks);
                return (
                  <div key={link.name} className="hdr-nav-link relative group">
                    <Link
                      href={link.href}
                      className={`relative inline-flex items-center gap-1 py-2 whitespace-nowrap transition-colors hover:text-[#546141] ${
                        active ? "text-[#546141] font-semibold" : ""
                      }`}
                    >
                      <span>{link.name}</span>
                      {link.sublinks && (
                        <ChevronDown className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" />
                      )}
                      <span
                        className={`absolute bottom-0 left-0 h-0.5 bg-[#92A877] transition-all duration-300 ${
                          active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                    {link.sublinks && (
                      <div className="invisible opacity-0 translate-y-1.5 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full w-48 rounded-xl bg-white border border-slate-100 shadow-lg py-2 z-50">
                        {link.sublinks.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            className={`block px-4 py-2 text-xs transition-colors ${
                              pathname === sub.href
                                ? "bg-[#F4F6EE] text-[#546141] font-bold"
                                : "text-slate-700 hover:bg-[#F4F6EE] hover:text-[#546141]"
                            }`}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 xl:gap-4 shrink-0">
              <span className="h-6 w-px bg-slate-200" />
              <Link
                href={data.button_link}
                className="hdr-cta inline-flex items-center gap-1.5 xl:gap-2 rounded-full bg-[#C5D89D] hover:bg-[#b5cb89] text-[#222922] px-3 xl:px-4 py-2 text-[11px] xl:text-xs font-bold whitespace-nowrap transition-all duration-200 hover:scale-[1.02] shadow-xs"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>{data.button_text}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="hdr-mobile-drawer lg:hidden overflow-hidden border-t border-slate-100 bg-[#FAFBF7] px-4 py-4 space-y-1.5 shadow-lg rounded-b-2xl">
          {data.links.map((link) => (
            <div key={link.name} className="hdr-mobile-item">
              {link.sublinks ? (
                <div className="rounded-xl bg-white/80 border border-slate-200/60 overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMobileSub(openMobileSub === link.name ? null : link.name)
                    }
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      openMobileSub === link.name
                        ? "bg-[#EEF2E6] text-[#546141]"
                        : "text-[#222922] hover:text-[#546141]"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        openMobileSub === link.name ? "rotate-180 text-[#546141]" : ""
                      }`}
                    />
                  </button>
                  {openMobileSub === link.name && (
                    <div className="hdr-mobile-sub overflow-hidden px-3 py-2 space-y-1 bg-white border-t border-slate-100">
                      {link.sublinks.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="hdr-mobile-sublink flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-600 hover:bg-[#F4F6EE] hover:text-[#546141] transition-colors"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#92A877]" />
                          <span>{sub.name}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isLinkActive(link.href)
                      ? "bg-[#EEF2E6] text-[#546141] font-bold"
                      : "text-[#222922] hover:bg-white hover:text-[#546141]"
                  }`}
                >
                  {link.name}
                </Link>
              )}
            </div>
          ))}
          <div className="hdr-mobile-item pt-2">
            <Link
              href={data.button_link}
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C5D89D] hover:bg-[#b5cb89] text-[#222922] px-4 py-2.5 text-xs font-bold transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{data.button_text}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
