"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Calendar, ChevronRight, MapPin, Phone, Mail } from "lucide-react";
import type { FooterData } from "../../types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const contactIcons: Record<string, React.ReactNode> = {
  mapPin: <MapPin className="w-5 h-5 text-[#f5ffe9]" />,
  phone: <Phone className="w-5 h-5 text-[#f5ffe9]" />,
  mail: <Mail className="w-5 h-5 text-[#f5ffe9]" />,
};

const socialIcons: Record<string, React.ReactNode> = {
  facebook: (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  ),
  instagram: (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
  youtube: (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  linkedin: (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  ),
};

export default function Footer({ data }: { data: FooterData }) {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            once: true,
          },
        });

        // Mother-and-baby background subtle zoom-out
        tl.fromTo(
          ".ftr-bg",
          { scale: 1.06, opacity: 0.45 },
          { scale: 1, opacity: 0.7, duration: 0.8 }
        )
          // Logo & description fade-up
          .from(
            ".ftr-brand",
            { y: 18, opacity: 0, duration: 0.65, stagger: 0.1 },
            "-=0.65"
          )
          // Social icons staggered scale reveal
          .from(
            ".ftr-social",
            { scale: 0.75, opacity: 0, duration: 0.5, stagger: 0.08 },
            "-=0.45"
          )
          // Footer headings sequential fade-up
          .from(
            ".ftr-col-title",
            { y: 14, opacity: 0, duration: 0.55, stagger: 0.1 },
            "-=0.5"
          )
          // Green heading underlines left-to-right scaleX reveal
          .from(
            ".ftr-col-line",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.55,
              stagger: 0.1,
            },
            "-=0.45"
          )
          // Navigation links staggered reveal
          .from(
            ".ftr-link",
            { x: -10, opacity: 0, duration: 0.5, stagger: 0.03 },
            "-=0.45"
          )
          // White contact bar bottom-to-top reveal
          .from(
            ".ftr-contact-bar",
            { y: 24, opacity: 0, duration: 0.7 },
            "-=0.35"
          )
          // Contact icons staggered scale
          .from(
            ".ftr-contact-icon",
            { scale: 0.75, opacity: 0, duration: 0.5, stagger: 0.1 },
            "-=0.45"
          )
          // Copyright fade-in
          .from(
            ".ftr-copyright",
            { opacity: 0, duration: 0.6 },
            "-=0.3"
          );
      });
    },
    { scope: footerRef }
  );

  const columns = [
    { title: "Explore", links: data.explore_links },
    { title: "Our Services", links: data.service_links },
    { title: "Useful Links", links: data.useful_links },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative isolate overflow-hidden bg-[#06331e] text-white"
      aria-label="Website footer"
    >
      {/* Decorative background — place footer-mother-baby.webp in public/images. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_0%,#236b3d_0%,transparent_58%),linear-gradient(120deg,#063b22_0%,#032d19_52%,#064426_100%)]" />
        <div
          className="ftr-bg absolute right-0 top-0 hidden h-full w-full bg-cover bg-right opacity-70 lg:block"
          style={{ backgroundImage: `url('${data.bg_image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#032b19]/75" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 pb-5 sm:px-6 sm:pt-12 lg:px-8 lg:pt-12 lg:pb-6">
        {/* Brand + three navigation columns */}
        <div
          className="grid grid-cols-1 gap-y-5 sm:gap-y-7 sm:grid-cols-2 sm:gap-x-7 lg:grid-cols-[1.45fr_1fr_1.1fr_1.35fr] lg:gap-x-0"
        >
          <div className="min-w-0 sm:pr-5 lg:pr-[clamp(1rem,2vw,2.5rem)]">
            <Link href="/" className="ftr-brand inline-block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d1ef65]">
              <img
                src={data.logo_image}
                alt={data.logo_text}
                className="block h-16 sm:h-20 w-auto object-contain object-left brightness-0 invert"
              />
            </Link>

            <p className="ftr-brand mt-4 max-w-xs text-xs leading-relaxed text-white/90">
              {data.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {data.socials.map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.icon}
                  className="ftr-social flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c9dc65] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c9dc65] hover:text-[#06331e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d1ef65]"
                >
                  {socialIcons[s.icon] || s.icon[0]}
                </a>
              ))}
            </div>
          </div>

          {columns.map(({ title, links }) => (
            <nav
              key={title}
              aria-label={title}
              className="min-w-0 lg:border-l lg:border-[#c8d992]/40 lg:px-6"
            >
              <h2 className="ftr-col-title text-sm font-extrabold leading-tight text-white">
                {title}
              </h2>
              <span aria-hidden="true" className="ftr-col-line mt-2 block h-0.5 w-10 rounded-full bg-gradient-to-r from-[#c9ef35] to-[#90cc0d]" />

              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.name} className="ftr-link">
                    <Link
                      href={link.href}
                      className="group flex w-fit max-w-full items-center gap-1.5 text-xs leading-snug text-white/90 transition-colors hover:text-[#d8f58b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d1ef65]"
                    >
                      <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#e0efa0] transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2.4} />
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Contact strip: address, phone, email and appointment CTA */}
        <div
          className="ftr-contact-bar mt-8 mx-auto max-w-5xl grid grid-cols-1 items-center gap-y-4 rounded-2xl border border-white/85 bg-gradient-to-br from-white to-[#eaf0e4] px-5 py-4 text-[#17241a] shadow-[0_10px_30px_#001b1255] sm:grid-cols-2 sm:gap-x-5 xl:grid-cols-[1.15fr_1fr_1.05fr_auto] xl:gap-x-0"
        >
          {data.contact_cards.map((card, idx) => {
            const href =
              card.icon === "phone" ? `tel:${card.value.replace(/[^+\d]/g, "")}`
                : card.icon === "mail" ? `mailto:${card.value.trim()}`
                  : undefined;

            return (
              <div
                key={card.label}
                className={`flex min-w-0 items-center gap-3 ${idx > 0 ? "xl:pl-5" : ""} ${idx < 2 ? "xl:border-r xl:border-[#79916f]/50 xl:pr-5" : ""}`}
              >
                <div aria-hidden="true" className="ftr-contact-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#287a0c] to-[#12500a]">
                  {contactIcons[card.icon] || contactIcons.mapPin}
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs font-extrabold leading-tight text-[#171d17]">{card.label}</h3>
                  {href ? (
                    <a href={href} className="mt-0.5 block break-words text-[11px] leading-snug text-[#202820] hover:text-[#286d17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#286d17]">
                      {card.value}
                    </a>
                  ) : (
                    <p className="mt-0.5 whitespace-pre-line break-words text-[11px] leading-snug text-[#202820]">{card.value}</p>
                  )}
                </div>
              </div>
            );
          })}

          <div className="min-w-0 xl:ml-4">
            <Link
              href={data.button_link}
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#67b413] to-[#175806] px-5 py-2.5 text-xs font-semibold leading-tight text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#286d17] xl:whitespace-nowrap"
            >
              <Calendar aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span>{data.button_text}</span>
              <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="ftr-copyright mt-6 flex items-center justify-center gap-4 sm:gap-6">
          <span aria-hidden="true" className="hidden h-px flex-1 bg-[#e6efce]/40 sm:block" />
          <p className="shrink-0 max-w-full text-center text-[11px] leading-relaxed text-white/85">
            {data.copyright}{" "}
            {data.powered_by && (
              <a
                href={data.powered_by.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#c9ef35] hover:underline"
              >
                {data.powered_by.label}
              </a>
            )}
          </p>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-[#e6efce]/40 sm:block" />
        </div>
      </div>
    </footer>
  );
}
