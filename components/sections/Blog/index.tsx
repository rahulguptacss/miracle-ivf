"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { BlogSectionData } from "../../types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Blog({
  data,
  showPagination = false,
}: {
  data: BlogSectionData;
  showPagination?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [page, setPage] = useState(1);
  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(data.posts.length / perPage));
  const visiblePosts = showPagination
    ? data.posts.slice((page - 1) * perPage, page * perPage)
    : data.posts;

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

        // Horizontal decorative lines scaleX + eyebrow
        tl.from(".blg-line-left", {
          scaleX: 0,
          transformOrigin: "right center",
          duration: 0.65,
        })
          .from(
            ".blg-line-right",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.65,
            },
            "<"
          )
          .from(
            ".blg-eyebrow",
            { opacity: 0, y: 8, duration: 0.6 },
            "-=0.45"
          )
          // Section heading line-by-line mask reveal
          .from(
            ".blg-title-line",
            {
              yPercent: 100,
              duration: 0.75,
              stagger: 0.15,
            },
            "-=0.4"
          )
          .from(
            ".blg-subtitle",
            { y: 14, opacity: 0, duration: 0.6 },
            "-=0.45"
          )
          // Featured blog image clip-path + subtle zoom-out (1.08 -> 1)
          .fromTo(
            ".blg-featured-img-wrap",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 1.0 },
            "-=0.4"
          )
          .fromTo(
            ".blg-featured-img",
            { scale: 1.08 },
            { scale: 1, duration: 1.1 },
            "<"
          )
          // Featured blog category, date, title, description, Read More staggered fade-up
          .from(
            ".blg-featured-item",
            {
              y: 18,
              opacity: 0,
              duration: 0.65,
              stagger: 0.15,
            },
            "-=0.75"
          )
          // Three bottom blog cards staggered entrance (y: 40, opacity: 0, scale: 0.97)
          .from(
            ".blg-card",
            {
              y: 40,
              opacity: 0,
              scale: 0.97,
              duration: 0.75,
              stagger: 0.15,
            },
            "-=0.45"
          );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="py-14 sm:py-20 bg-[#FAFBF7] overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-3">
            <span className="blg-line-left w-12 sm:w-16 h-px bg-[#6B7E42]" />
            <p className="blg-eyebrow text-xs font-bold text-[#5B6B38]">
              {data.eyebrow}
            </p>
            <span className="blg-line-right w-12 sm:w-16 h-px bg-[#6B7E42]" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#222922]">
            <span className="block overflow-hidden">
              <span className="blg-title-line block">{data.title}</span>
            </span>
          </h2>
          <p className="blg-subtitle text-xs sm:text-sm text-slate-600">
            {data.subtitle}
          </p>
        </div>

        {/* Featured Blog Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="blg-featured-img-wrap lg:col-span-6 h-64 sm:h-80 rounded-3xl overflow-hidden shadow-sm border border-slate-100">
            <img
              src={data.featured.image}
              alt={data.featured.title}
              className="blg-featured-img w-full h-full object-cover will-change-transform"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <div className="blg-featured-item flex items-center gap-3 text-[11px]">
              <span className="rounded-full bg-[#5B6B38] text-white px-3.5 py-1 font-bold uppercase tracking-wider">
                {data.featured.category}
              </span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-600 font-medium">
                {data.featured.date}
              </span>
            </div>
            <h3 className="blg-featured-item text-2xl sm:text-3xl font-serif font-bold text-[#222922] leading-snug">
              {data.featured.title}
            </h3>
            <p className="blg-featured-item text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg">
              {data.featured.excerpt}
            </p>
            <div className="blg-featured-item pt-1">
              <Link
                href={`/blog/${data.featured.slug}`}
                className="group inline-flex items-center gap-2 rounded-full bg-[#6B7E42] hover:bg-[#546433] text-white px-6 py-2.5 text-xs font-semibold transition-colors"
              >
                <span>{data.button_text}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3-Column Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visiblePosts.map((post) => (
            <div
              key={post.slug}
              className="blg-card group rounded-2xl bg-[#FAFBF7] border border-slate-200/70 overflow-hidden shadow-xs hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#222922] leading-snug">
                  {post.title}
                </h3>
                <div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-[#768A47] hover:bg-[#5B6B38] text-white px-4 py-2 text-[11px] font-semibold transition-colors"
                  >
                    <span>{data.button_text}</span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {showPagination && totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-[#5B6B38] disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }).map((_, i) => {
              const pNum = i + 1;
              return (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => setPage(pNum)}
                  className={`w-9 h-9 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    page === pNum
                      ? "bg-[#5B6B38] text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#5B6B38]"
                  }`}
                >
                  {pNum}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-[#5B6B38] disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
