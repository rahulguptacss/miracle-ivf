"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import type { HeroSectionData } from "../../types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero({ data }: { data: HeroSectionData }) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Eyebrow fade-in + horizontal line expansion
        tl.from(".hero-eyebrow-text", {
          opacity: 0,
          y: 8,
          duration: 0.45,
        })
          .from(
            ".hero-eyebrow-line-left",
            {
              scaleX: 0,
              transformOrigin: "right center",
              duration: 0.5,
              ease: "power4.out",
            },
            "<"
          )
          .from(
            ".hero-eyebrow-line-right",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.5,
              ease: "power4.out",
            },
            "<"
          )
          // Main heading line-by-line masked reveal
          .from(
            ".hero-title-line",
            {
              yPercent: 100,
              duration: 0.75,
              stagger: 0.12,
              ease: "power4.out",
            },
            "-=0.3"
          )
          // Description & CTA staggered fade-up
          .from(
            [".hero-desc", ".hero-cta"],
            {
              y: 18,
              opacity: 0,
              duration: 0.55,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.45"
          )
          // Left image: left-to-right clip-path reveal
          .fromTo(
            ".hero-img-left",
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 0.85,
              ease: "power4.out",
            },
            "-=0.45"
          )
          // Right image: bottom-to-top clip-path reveal
          .fromTo(
            ".hero-img-right",
            { clipPath: "inset(100% 0 0 0)" },
            {
              clipPath: "inset(0% 0 0 0)",
              duration: 0.85,
              ease: "power4.out",
            },
            "-=0.7"
          );

        // Subtle image parallax on scroll (desktop & tablet)
        mm.add("(min-width: 768px)", () => {
          gsap.to(".hero-img-inner", {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="bg-white py-10 sm:py-14 lg:py-16 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Top Row: Heading Left, Description + CTA Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="hero-eyebrow-line-left w-7 h-0.5 bg-[#3F4A32]" />
              <p className="hero-eyebrow-text text-[11px] font-bold uppercase tracking-[0.18em] text-[#3F4A32]">
                {data.eyebrow}
              </p>
              <span className="hero-eyebrow-line-right w-7 h-0.5 bg-[#3F4A32]" />
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#3F4A32] leading-[1.1] tracking-tight">
              <span className="block overflow-hidden">
                <span className="hero-title-line block">
                  {data.title_line1}
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-title-line block">
                  <span className="text-[#B6CE89]">
                    {data.title_highlight}
                  </span>{" "}
                  {data.title_end}
                </span>
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5 space-y-4 lg:pb-1">
            <p className="hero-desc text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md">
              {data.description}
            </p>
            <div className="hero-cta">
              <Link
                href={data.button_link}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#5A6B47] hover:bg-[#495739] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-colors"
              >
                <span>{data.button_text}</span>
                <span className="w-6 h-6 rounded-full bg-white text-[#5A6B47] flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Row: Asymmetric 2-Image Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="hero-img-left md:col-span-4 rounded-3xl overflow-hidden shadow-md border border-slate-100">
            <img
              src={data.left_image}
              alt="IVF Laboratory"
              className="hero-img-inner w-full h-56 sm:h-72 lg:h-[340px] object-cover scale-105 will-change-transform"
            />
          </div>

          <div className="hero-img-right md:col-span-8 rounded-3xl overflow-hidden shadow-md border border-slate-100">
            <img
              src={data.right_image}
              alt="Fertility Consultation"
              className="hero-img-inner w-full h-56 sm:h-72 lg:h-[340px] object-cover scale-105 will-change-transform"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
