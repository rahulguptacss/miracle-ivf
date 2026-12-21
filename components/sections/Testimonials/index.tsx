"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Quote, Star } from "lucide-react";
import type { TestimonialItem, TestimonialsSectionData } from "../../types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Testimonials({
  data,
  limit,
}: {
  data: TestimonialsSectionData;
  limit?: number;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const items = limit ? data.items.slice(0, limit) : data.items;
  const col1 = items.filter((_, i) => i === 0 || i === 3);
  const col2 = items.filter((_, i) => i === 1 || i === 4 || i === 6);
  const col3 = items.filter((_, i) => i === 2 || i === 5);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", immediateRender: false },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 92%",
            once: true,
          },
        });

        // Heading clip-path reveal
        tl.fromTo(
          ".tst-heading",
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 0.7 }
        )
          .from(
            ".tst-desc",
            { y: 14, opacity: 0, duration: 0.5 },
            "-=0.45"
          )
          // Center-out masonry wave on cards
          .from(
            ".tst-card-center",
            {
              y: 22,
              scale: 0.96,
              opacity: 0,
              duration: 0.55,
              stagger: 0.1,
            },
            "-=0.35"
          )
          .from(
            ".tst-card-side",
            {
              y: 22,
              scale: 0.96,
              opacity: 0,
              duration: 0.55,
              stagger: 0.08,
            },
            "-=0.45"
          )
          // Quote icons soft scale-in
          .from(
            ".tst-quote",
            {
              scale: 0.7,
              opacity: 0,
              duration: 0.4,
              stagger: 0.05,
            },
            "-=0.45"
          )
          // 5 rating stars individually with 0.045s stagger
          .from(
            ".tst-star",
            {
              scale: 0.5,
              opacity: 0,
              duration: 0.3,
              stagger: 0.045,
            },
            "-=0.45"
          )
          // Horizontal divider lines left-to-right
          .from(
            ".tst-divider",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.45,
              stagger: 0.06,
            },
            "-=0.5"
          )
          // Avatars, names & designations
          .from(
            ".tst-author",
            {
              y: 10,
              opacity: 0,
              duration: 0.45,
              stagger: 0.06,
            },
            "-=0.4"
          );
      });
    },
    { scope: sectionRef }
  );

  const renderCard = (
    item: TestimonialItem,
    idx: number,
    colClass: string
  ) => (
    <div
      key={`${item.name}-${idx}`}
      className={`${colClass} group rounded-2xl bg-[#F3F6EC] p-6 border border-[#E4ECD8] space-y-4 hover:-translate-y-[5px] hover:shadow-lg hover:border-[#A4C373] hover:bg-white transition-all duration-300`}
    >
      {/* Quote Badge + Stars */}
      <div className="flex items-center justify-between">
        <div className="tst-quote w-9 h-7 rounded-lg bg-[#5B6842] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
          <Quote className="w-3.5 h-3.5 fill-white" />
        </div>
        <div className="flex items-center gap-0.5 text-[#84A94C]">
          {Array.from({ length: 5 }).map((_, sIdx) => (
            <Star
              key={sIdx}
              className={`tst-star w-3.5 h-3.5 ${
                sIdx < item.rating ? "fill-[#84A94C]" : "text-[#84A94C]/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Quote Text */}
      <p className="text-xs sm:text-[13px] text-[#222922] leading-relaxed font-medium">
        {item.quote}
      </p>

      {/* Divider + Author */}
      <div className="pt-3 relative">
        <span className="tst-divider absolute top-0 left-0 right-0 h-px bg-slate-300/60 block" />
        <div className="tst-author flex items-center gap-3">
          <img
            src={item.avatar}
            alt={item.name}
            className="w-10 h-10 rounded-full object-cover border border-white shadow-xs"
          />
          <div>
            <p className="text-xs font-extrabold text-[#222922]">{item.name}</p>
            <p className="text-[11px] text-slate-500">{item.role}</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section ref={sectionRef} className="py-14 sm:py-20 bg-[#FAFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-2">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-[#84A94C]" />
              <p className="text-xs font-bold text-[#3E4732]">{data.eyebrow}</p>
            </div>
            <h2 className="tst-heading text-2xl sm:text-4xl font-extrabold text-[#3E4732] leading-tight">
              {data.title_line1}{" "}
              <span className="text-[#A4C373]">{data.title_highlight}</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="tst-desc text-xs sm:text-sm text-slate-600 leading-relaxed">
              {data.description}
            </p>
          </div>
        </div>

        {/* 3-Column Staggered Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
          <div className="space-y-5 lg:mt-10">
            {col1.map((item, i) => renderCard(item, i, "tst-card-side"))}
          </div>
          <div className="space-y-5">
            {col2.map((item, i) => renderCard(item, i + 2, "tst-card-center"))}
          </div>
          <div className="space-y-5 lg:mt-10 md:col-span-2 lg:col-span-1">
            {col3.map((item, i) => renderCard(item, i + 5, "tst-card-side"))}
          </div>
        </div>
      </div>
    </section>
  );
}
