"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { StatsSectionData } from "../../types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Stats({ data }: { data: StatsSectionData }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const counterEls = gsap.utils.toArray<HTMLElement>(".stat-counter");
        counterEls.forEach((el) => {
          const raw = el.dataset.target || "0";
          const numeric = parseInt(raw.replace(/[^0-9]/g, ""), 10) || 0;
          const suffix = raw.replace(/[0-9,]/g, "");
          const obj = { val: 0 };

          gsap.to(obj, {
            val: numeric,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val)}${suffix}`;
            },
          });
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-10 sm:py-14 bg-[#F7F8F4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
        {data.items.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="relative flex items-center justify-center py-4"
          >
            <span
              data-target={item.value}
              className="stat-counter text-6xl sm:text-7xl font-black text-[#B6CE78] select-none leading-none tracking-tight"
            >
              {item.value}
            </span>
            <span className="absolute bg-[#F7F8F4] px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#3E4732] whitespace-nowrap">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
