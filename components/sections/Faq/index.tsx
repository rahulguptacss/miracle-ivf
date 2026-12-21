"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown } from "lucide-react";
import type { FaqSectionData } from "../../types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Faq({ data }: { data: FaqSectionData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const answerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [openIndex, setOpenIndex] = useState<number>(0);

  // Entrance ScrollTrigger animations
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", immediateRender: false },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        });

        // Decorative floral graphic subtle scale & opacity
        tl.from(".faq-floral", {
          scale: 0.8,
          opacity: 0,
          duration: 0.8,
        })
          // Left-side heading vertical mask reveal
          .from(
            ".faq-title-line",
            {
              yPercent: 100,
              duration: 0.65,
              stagger: 0.1,
            },
            "-=0.6"
          )
          // Description & Contact Us button staggered fade-up
          .from(
            [".faq-desc", ".faq-cta"],
            {
              y: 16,
              opacity: 0,
              duration: 0.55,
              stagger: 0.12,
            },
            "-=0.4"
          )
          // Right-side FAQ rows sequentially from x: 25 to x: 0 (0.12s stagger)
          .from(
            ".faq-row",
            {
              x: 25,
              opacity: 0,
              duration: 0.55,
              stagger: 0.12,
            },
            "-=0.5"
          )
          // Divider lines scaleX reveal
          .from(
            ".faq-divider",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.5,
              stagger: 0.08,
            },
            "-=0.5"
          );
      });
    },
    { scope: sectionRef }
  );

  // Accordion height + opacity animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      answerRefs.current.forEach((el, idx) => {
        if (!el) return;
        const isOpen = openIndex === idx;

        mm.add("(prefers-reduced-motion: no-preference)", () => {
          if (isOpen) {
            gsap.to(el, {
              height: "auto",
              opacity: 1,
              duration: 0.4,
              ease: "power3.inOut",
            });
          } else {
            gsap.to(el, {
              height: 0,
              opacity: 0,
              duration: 0.4,
              ease: "power3.inOut",
            });
          }
        });

        mm.add("(prefers-reduced-motion: reduce)", () => {
          gsap.set(el, {
            height: isOpen ? "auto" : 0,
            opacity: isOpen ? 1 : 0,
          });
        });
      });
    },
    { scope: sectionRef, dependencies: [openIndex] }
  );

  return (
    <section
      ref={sectionRef}
      className="py-14 sm:py-20 bg-white overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column */}
        <div className="lg:col-span-4 space-y-4 relative">
          {/* Subtle Decorative Floral Graphic */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="faq-floral pointer-events-none absolute -top-4 left-12 w-44 h-44 text-[#EEF3E2] -z-0"
            fill="currentColor"
          >
            <ellipse cx="100" cy="40" rx="18" ry="38" />
            <ellipse cx="100" cy="160" rx="18" ry="38" />
            <ellipse cx="40" cy="100" rx="38" ry="18" />
            <ellipse cx="160" cy="100" rx="38" ry="18" />
            <ellipse cx="58" cy="58" rx="16" ry="34" transform="rotate(-45 58 58)" />
            <ellipse cx="142" cy="142" rx="16" ry="34" transform="rotate(-45 142 142)" />
            <ellipse cx="142" cy="58" rx="16" ry="34" transform="rotate(45 142 58)" />
            <ellipse cx="58" cy="142" rx="16" ry="34" transform="rotate(45 58 142)" />
          </svg>

          <h2 className="relative z-10 text-3xl sm:text-4xl font-serif font-bold text-[#3E4732] leading-[1.12]">
            <span className="block overflow-hidden">
              <span className="faq-title-line block">{data.title_line1}</span>
            </span>
            <span className="block overflow-hidden">
              <span className="faq-title-line block">{data.title_line2}</span>
            </span>
            <span className="block overflow-hidden">
              <span className="faq-title-line block italic font-semibold">
                {data.title_line3}
              </span>
            </span>
          </h2>
          <p className="faq-desc relative z-10 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xs">
            {data.subtitle}
          </p>
          <div className="faq-cta relative z-10 pt-1">
            <Link
              href={data.button_link}
              className="inline-flex items-center justify-center rounded-full bg-[#A8C66C] hover:bg-[#5B6842] text-white px-7 py-2.5 text-xs font-bold transition-colors"
            >
              {data.button_text}
            </Link>
          </div>
        </div>

        {/* Right Clean Divider Accordion */}
        <div className="lg:col-span-8">
          {data.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question} className="faq-row relative py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 py-4 text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6842]"
                >
                  <span className="text-xs sm:text-sm font-extrabold text-[#222922]">
                    {item.question}
                  </span>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      isOpen
                        ? "bg-[#3E4732] text-white"
                        : "bg-[#A8C66C] text-white"
                    }`}
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  ref={(el) => {
                    answerRefs.current[idx] = el;
                  }}
                  style={{
                    height: idx === 0 ? "auto" : 0,
                    opacity: idx === 0 ? 1 : 0,
                  }}
                  className="overflow-hidden"
                >
                  <div className="pb-4 pr-8 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {item.answer}
                  </div>
                </div>

                <span className="faq-divider block h-px w-full bg-slate-200/80" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
