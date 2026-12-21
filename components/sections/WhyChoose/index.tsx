"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  Cpu,
  TrendingUp,
  HeartHandshake,
  Award,
  Footprints,
} from "lucide-react";
import type { WhyChooseSectionData } from "../../types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const featureIcons: Record<string, React.ReactNode> = {
  cpu: <Cpu className="w-5 h-5 text-[#3E4732]" />,
  trendingUp: <TrendingUp className="w-5 h-5 text-[#3E4732]" />,
  heartHandshake: <HeartHandshake className="w-5 h-5 text-[#3E4732]" />,
  award: <Award className="w-5 h-5 text-[#3E4732]" />,
};

export default function WhyChoose({ data }: { data: WhyChooseSectionData }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        // Large couple image clip-path reveal
        tl.fromTo(
          ".wc-left-img",
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 1.0 }
        )
          // Circular badge scale and fade-in
          .from(
            ".wc-badge",
            {
              scale: 0.75,
              opacity: 0,
              duration: 0.7,
            },
            "-=0.55"
          )
          // Eyebrow, heading, description sequentially
          .from(
            ".wc-eyebrow",
            { y: 14, opacity: 0, duration: 0.6 },
            "-=0.75"
          )
          .from(
            ".wc-heading",
            { y: 20, opacity: 0, duration: 0.7 },
            "-=0.45"
          )
          .from(
            ".wc-desc",
            { y: 16, opacity: 0, duration: 0.65 },
            "-=0.45"
          )
          // Four feature items staggered fade-up
          .from(
            ".wc-feature-item",
            {
              y: 18,
              opacity: 0,
              duration: 0.65,
              stagger: 0.1,
            },
            "-=0.4"
          )
          // IVF laboratory image bottom-to-top reveal
          .fromTo(
            ".wc-lab-img",
            { clipPath: "inset(100% 0 0 0)" },
            { clipPath: "inset(0% 0 0 0)", duration: 0.9 },
            "-=0.5"
          )
          // Comprehensive IVF Solutions card right-to-left slide & fade-in
          .from(
            ".wc-solutions-card",
            {
              x: 24,
              opacity: 0,
              duration: 0.75,
            },
            "-=0.65"
          );

        // Subtle scroll-based parallax on large couple image (desktop & tablet)
        mm.add("(min-width: 768px)", () => {
          gsap.to(".wc-left-img-inner", {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="py-10 sm:py-14 bg-white overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Image with Circular Olive Badge */}
        <div className="lg:col-span-5 relative">
          <div className="wc-left-img rounded-3xl overflow-hidden shadow-md">
            <img
              src={data.left_image}
              alt={data.title_line1}
              className="wc-left-img-inner w-full h-80 sm:h-[460px] object-cover scale-105 will-change-transform"
            />
          </div>

          {/* Circular Badge */}
          <div className="wc-badge hidden sm:flex flex-col items-center justify-center absolute -bottom-4 right-4 w-28 h-28 rounded-full bg-[#4B5B2E] text-white text-center p-2 shadow-xl border-4 border-white">
            <Footprints className="w-6 h-6 text-[#D9E8B8] mb-1" />
            <span className="text-[8px] font-bold uppercase tracking-wider leading-tight text-[#EBF3D8]">
              {data.badge_text}
            </span>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2.5">
            <div className="wc-eyebrow inline-flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-[#84A94C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#3E4732]">
                {data.eyebrow}
              </p>
            </div>
            <h2 className="wc-heading text-2xl sm:text-4xl font-extrabold text-[#222922] leading-tight">
              {data.title_line1}{" "}
              <span className="text-[#84A94C]">{data.title_highlight}</span>
            </h2>
            <p className="wc-desc text-xs sm:text-sm text-slate-600 leading-relaxed">
              {data.description}
            </p>
          </div>

          {/* 2x2 Feature Grid with Dividers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-y border-slate-200/80">
            {data.features.map((feat, idx) => (
              <div
                key={feat.title}
                className={`wc-feature-item group flex items-center gap-3 py-2.5 ${
                  idx % 2 === 0
                    ? "sm:border-r sm:border-slate-200/80 sm:pr-5"
                    : "sm:pl-5"
                } ${idx < 2 ? "border-b border-slate-200/80" : ""}`}
              >
                <div className="w-11 h-11 rounded-xl bg-[#E5EED4] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                  {featureIcons[feat.icon] || featureIcons.cpu}
                </div>
                <p className="text-xs sm:text-[13px] font-extrabold text-[#222922] leading-snug">
                  {feat.title}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Split: Lab Image + Comprehensive IVF Solutions Card */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            <div className="wc-lab-img sm:col-span-5 rounded-2xl overflow-hidden">
              <img
                src={data.bottom_image}
                alt="Embryology Lab"
                className="w-full h-44 sm:h-full object-cover"
              />
            </div>
            <div className="wc-solutions-card sm:col-span-7 rounded-2xl bg-[#F1F5E8] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <h3 className="text-sm sm:text-base font-extrabold text-[#222922] pb-2 border-b border-slate-300/60">
                  {data.card_title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {data.card_description}
                </p>
              </div>
              <div>
                <Link
                  href={data.button_link}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#3D4B26] to-[#5A6B47] hover:opacity-95 text-white pl-5 pr-1.5 py-1.5 text-xs font-semibold transition-all"
                >
                  <span>{data.button_text}</span>
                  <span className="w-6 h-6 rounded-full bg-[#C5D89D] text-[#222922] flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
