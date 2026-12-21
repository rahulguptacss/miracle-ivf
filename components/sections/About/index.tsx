"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Play, Users, Stethoscope } from "lucide-react";
import type { AboutSectionData } from "../../types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const statIcons: Record<string, React.ReactNode> = {
  users: <Users className="w-5 h-5 text-[#4A553B]" />,
  stethoscope: <Stethoscope className="w-5 h-5 text-[#4A553B]" />,
};

export default function About({
  data,
  showButton = true,
}: {
  data: AboutSectionData;
  showButton?: boolean;
}) {
  const aboutRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: aboutRef.current,
            start: "top 80%",
            once: true,
          },
        });

        // Eyebrow line expand + text fade
        tl.from(".abt-eyebrow-line", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.5,
        })
          .from(
            ".abt-eyebrow-text",
            { opacity: 0, x: -8, duration: 0.45 },
            "-=0.35"
          )
          // Staggered masked heading reveal
          .from(
            ".abt-title-line",
            {
              yPercent: 100,
              duration: 0.7,
              stagger: 0.12,
            },
            "-=0.25"
          )
          // Description fade-up
          .from(
            ".abt-desc",
            { y: 18, opacity: 0, duration: 0.55 },
            "-=0.4"
          )
          // Directional image clip-path reveals
          .fromTo(
            ".abt-img-sec",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.85 },
            "-=0.4"
          )
          .fromTo(
            ".abt-img-main",
            { clipPath: "inset(0 0 100% 0)" },
            { clipPath: "inset(0 0 0% 0)", duration: 0.85 },
            "-=0.7"
          )
          // Delayed CTA reveal
          .from(
            ".abt-cta",
            { y: 14, opacity: 0, duration: 0.45 },
            "-=0.35"
          )
          // Staggered stat icons
          .from(
            ".abt-stat-icon",
            {
              scale: 0.8,
              opacity: 0,
              duration: 0.45,
              stagger: 0.15,
            },
            "-=0.35"
          );

        // Dynamic number counters
        const counterEls = gsap.utils.toArray<HTMLElement>(".abt-stat-num");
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
              trigger: aboutRef.current,
              start: "top 80%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val).toLocaleString()}${suffix}`;
            },
          });
        });

        // Soft video icon pulse
        gsap.to(".abt-video-pulse", {
          scale: 1.1,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Subtle opposite-direction image parallax on desktop/tablet
        mm.add("(min-width: 768px)", () => {
          gsap.to(".abt-img-sec-inner", {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: aboutRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
          gsap.to(".abt-img-main-inner", {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: aboutRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      });
    },
    { scope: aboutRef }
  );

  return (
    <section ref={aboutRef} className="py-10 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-[#F4F5ED] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center overflow-hidden">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5 relative z-10">
            <div className="inline-flex items-center gap-3">
              <span className="abt-eyebrow-line w-6 h-0.5 bg-[#4A553B]" />
              <p className="abt-eyebrow-text text-xs font-bold text-[#4A553B]">
                {data.eyebrow}
              </p>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#3E4732] leading-tight">
              <span className="block overflow-hidden">
                <span className="abt-title-line block">{data.title_line1}</span>
              </span>
              <span className="block overflow-hidden">
                <span className="abt-title-line block">
                  {data.title_line2}{" "}
                  <span className="text-[#A4C373]">{data.title_highlight}</span>
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="abt-title-line block">Journey</span>
              </span>
            </h2>

            <p className="abt-desc text-xs sm:text-sm text-slate-600 leading-relaxed">
              {data.description}
            </p>

            {/* Secondary Lab Image with Notched Bottom-Left Explore More */}
            <div className="abt-img-sec relative rounded-2xl overflow-hidden">
              <img
                src={data.secondary_image}
                alt="IVF Lab"
                className="abt-img-sec-inner w-full h-52 sm:h-56 object-cover scale-105 will-change-transform"
              />
              {showButton && (
                <div className="abt-cta absolute bottom-0 left-0 bg-[#F4F5ED] pt-2.5 pr-3 rounded-tr-2xl">
                  <Link
                    href={data.button_link}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#4B5338] hover:bg-[#3c432d] text-white pl-4 pr-1.5 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>{data.button_text}</span>
                    <span className="w-6 h-6 rounded-full bg-[#B6CE89] text-[#222922] flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 space-y-6 relative z-10">
            {/* Main Image with Notched Top-Right Watch Video */}
            <div className="abt-img-main relative rounded-3xl overflow-hidden">
              <img
                src={data.main_image}
                alt="Expecting Couple"
                className="abt-img-main-inner w-full h-64 sm:h-80 lg:h-[340px] object-cover scale-105 will-change-transform"
              />
              <div className="absolute top-0 right-0 bg-[#F4F5ED] pb-2.5 pl-3 rounded-bl-2xl">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-slate-50 text-[#222922] pl-1.5 pr-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span className="abt-video-pulse w-6 h-6 rounded-full bg-[#4B5338] text-white flex items-center justify-center">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                  <span>{data.video_label}</span>
                </Link>
              </div>
            </div>

            {/* At a Glance Stats */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4A553B] shrink-0">
                  {data.at_a_glance_label}
                </p>
                <span className="h-px flex-1 bg-[#B6CE89]/70" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-0">
                {data.stats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`flex items-center gap-3.5 ${
                      idx === 0
                        ? "sm:border-r sm:border-slate-300/70 sm:pr-6"
                        : "sm:pl-6"
                    }`}
                  >
                    <div className="abt-stat-icon w-11 h-11 rounded-xl bg-[#E3EBD3] flex items-center justify-center shrink-0">
                      {statIcons[stat.icon] || statIcons.users}
                    </div>
                    <div>
                      <p
                        className="abt-stat-num text-2xl sm:text-3xl font-extrabold text-[#4A553B] leading-none"
                        data-target={stat.value}
                      >
                        {stat.value}
                      </p>
                      <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
