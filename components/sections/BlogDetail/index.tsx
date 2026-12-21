"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Quote,
  User,
  FlaskConical,
  HeartPulse,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { BlogPost } from "../../types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const stepCards = [
  {
    icon: <FlaskConical className="w-5 h-5 text-[#5B7523]" />,
    badge: "Step 01",
    desc: "Comprehensive fertility evaluation, hormone profiling, and ultrasound assessment.",
  },
  {
    icon: <HeartPulse className="w-5 h-5 text-[#5B7523]" />,
    badge: "Step 02",
    desc: "Personalized ovarian stimulation and close monitoring by our specialists.",
  },
  {
    icon: <Sparkles className="w-5 h-5 text-[#5B7523]" />,
    badge: "Step 03",
    desc: "Precision lab fertilization, embryo culture, and genetic screening.",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-[#5B7523]" />,
    badge: "Step 04",
    desc: "Gentle embryo transfer and dedicated post-transfer luteal support.",
  },
];

export default function BlogDetail({ post }: { post: BlogPost }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Top hero entrance timeline
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".bd-badge", {
          scale: 0.9,
          opacity: 0,
          duration: 0.5,
        })
          .from(
            ".bd-title-line",
            {
              yPercent: 100,
              duration: 0.7,
            },
            "-=0.3"
          )
          .from(
            ".bd-meta-item",
            {
              y: 10,
              opacity: 0,
              duration: 0.45,
              stagger: 0.08,
              ease: "power2.out",
            },
            "-=0.4"
          )
          .fromTo(
            ".bd-featured-wrap",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.9 },
            "-=0.3"
          )
          .fromTo(
            ".bd-featured-img",
            { scale: 1.08 },
            { scale: 1, duration: 1.0 },
            "<"
          );

        // Paragraphs gentle fade-up
        gsap.utils.toArray<HTMLElement>(".bd-para").forEach((el) => {
          gsap.from(el, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });

        // Quote box + separate icon animation
        const qTl = gsap.timeline({
          defaults: { ease: "power3.out", immediateRender: false },
          scrollTrigger: {
            trigger: ".bd-quote-box",
            start: "top 85%",
            once: true,
          },
        });
        qTl
          .from(".bd-quote-box", { y: 20, opacity: 0, duration: 0.6 })
          .from(
            ".bd-quote-icon",
            { scale: 0.7, rotation: -10, opacity: 0, duration: 0.45 },
            "-=0.4"
          );

        // Article headings + expanding green underline
        gsap.utils.toArray<HTMLElement>(".bd-heading-wrap").forEach((wrap) => {
          const h = wrap.querySelector(".bd-heading");
          const line = wrap.querySelector(".bd-heading-line");
          const hTl = gsap.timeline({
            defaults: { ease: "power3.out", immediateRender: false },
            scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
          });
          if (h) hTl.from(h, { y: 16, opacity: 0, duration: 0.55 });
          if (line) {
            hTl.from(
              line,
              { scaleX: 0, transformOrigin: "left center", duration: 0.5 },
              "-=0.35"
            );
          }
        });

        // Content images reveal
        gsap.utils.toArray<HTMLElement>(".bd-content-img-wrap").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(100% 0 0 0)" },
            {
              clipPath: "inset(0% 0 0 0)",
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
            }
          );
        });

        // Step cards staggered reveal (0.12s)
        gsap.from(".bd-step-card", {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.12,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".bd-steps-grid",
            start: "top 85%",
            once: true,
          },
        });

        // Conclusion gentle fade-up
        gsap.from(".bd-conclusion", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".bd-conclusion",
            start: "top 85%",
            once: true,
          },
        });

        // Subtle desktop-only parallax on content images
        mm.add("(min-width: 768px)", () => {
          gsap.utils.toArray<HTMLElement>(".bd-parallax-img").forEach((img) => {
            gsap.to(img, {
              yPercent: -6,
              ease: "none",
              scrollTrigger: {
                trigger: img,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          });
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="py-12 sm:py-16 bg-white overflow-x-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Meta & Title */}
        <div className="space-y-4">
          <span className="bd-badge inline-block rounded-full bg-[#5B7523] text-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider">
            {post.category}
          </span>

          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#222922] leading-tight">
            <span className="block overflow-hidden">
              <span className="bd-title-line block">{post.title}</span>
            </span>
          </h2>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span className="bd-meta-item inline-flex items-center gap-1.5 font-semibold text-[#3E4732]">
              <User className="w-3.5 h-3.5 text-[#7DA63B]" />
              By {post.author || "Dr. Neha Sharma"}
            </span>
            <span className="bd-meta-item text-slate-300">|</span>
            <span className="bd-meta-item inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#7DA63B]" />
              {post.date}
            </span>
            <span className="bd-meta-item text-slate-300">|</span>
            <span className="bd-meta-item inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#7DA63B]" />
              {post.read_time || "6 Min Read"}
            </span>
          </div>
        </div>

        {/* Hero Image */}
        <div className="bd-featured-wrap rounded-3xl overflow-hidden shadow-md border border-slate-100">
          <img
            src={post.image}
            alt={post.title}
            className="bd-featured-img w-full h-64 sm:h-96 object-cover will-change-transform"
          />
        </div>

        {/* Intro Paragraph */}
        <p className="bd-para text-sm sm:text-base text-slate-600 leading-relaxed">
          {post.excerpt} At Miracle IVF, our fertility specialists combine
          evidence-based reproductive medicine with compassionate,
          individualized care to support you at every milestone.
        </p>

        {/* Quote Box */}
        <div className="bd-quote-box rounded-2xl bg-[#F3F6EC] p-6 sm:p-7 border border-[#E4ECD8] flex items-start gap-4">
          <Quote className="bd-quote-icon w-7 h-7 text-[#84B33E] shrink-0 mt-0.5" />
          <p className="text-sm sm:text-base font-serif italic text-[#3E4732] leading-relaxed">
            “
            {post.quote ||
              "Proactive fertility care and personalized guidance empower couples to move forward with confidence, clarity, and renewed hope."}
            ”
          </p>
        </div>

        {/* Section 1 */}
        <div className="space-y-4">
          <div className="bd-heading-wrap">
            <h3 className="bd-heading text-xl sm:text-2xl font-serif font-bold text-[#222922]">
              {post.section1_title || "Why Personalized Fertility Care Matters"}
            </h3>
            <span className="bd-heading-line block w-14 h-0.5 bg-[#84B33E] mt-1.5" />
          </div>
          <p className="bd-para text-xs sm:text-sm text-slate-600 leading-relaxed">
            {post.section1_body ||
              "Every fertility journey is unique. Understanding your hormonal profile, ovarian reserve, and lifestyle factors allows our team to craft a tailored treatment plan that maximizes safety and success rates."}
          </p>
          <div className="bd-content-img-wrap rounded-2xl overflow-hidden border border-slate-100 shadow-xs">
            <img
              src={post.section1_image || "/about/2.png"}
              alt={post.section1_title || post.title}
              className="bd-parallax-img w-full h-56 sm:h-72 object-cover scale-105 will-change-transform"
            />
          </div>
        </div>

        {/* Section 2: 4-Column Step Cards */}
        <div className="space-y-4">
          <div className="bd-heading-wrap">
            <h3 className="bd-heading text-xl sm:text-2xl font-serif font-bold text-[#222922]">
              {post.steps_title || "Essential Stages of Care"}
            </h3>
            <span className="bd-heading-line block w-14 h-0.5 bg-[#84B33E] mt-1.5" />
          </div>
          <div className="bd-steps-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(post.steps || stepCards).map((card, idx) => (
              <div
                key={card.badge}
                className="bd-step-card rounded-2xl bg-[#F3F6EC] p-4 border border-[#E4ECD8] text-center space-y-2.5 hover:-translate-y-[5px] hover:shadow-md transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-white mx-auto flex items-center justify-center shadow-xs">
                  {stepCards[idx % stepCards.length].icon}
                </div>
                <span className="inline-block rounded-full bg-[#7DA63B] text-white px-3 py-0.5 text-[10px] font-bold">
                  {card.badge}
                </span>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Lifestyle Tips + Side Image */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="bd-heading-wrap">
              <h3 className="bd-heading text-xl sm:text-2xl font-serif font-bold text-[#222922]">
                {post.tips_title || "Lifestyle Tips for Better Fertility Health"}
              </h3>
              <span className="bd-heading-line block w-14 h-0.5 bg-[#84B33E] mt-1.5" />
            </div>
            <p className="bd-para text-xs sm:text-sm text-slate-600 leading-relaxed">
              {post.tips_body ||
                "Alongside medical treatment, a balanced diet, regular moderate exercise, stress management, and quality sleep play a vital role in supporting reproductive wellness."}
            </p>
          </div>
          <div className="bd-content-img-wrap md:col-span-4 rounded-2xl overflow-hidden border border-slate-100 shadow-xs">
            <img
              src={post.tips_image || "/images/mission.png"}
              alt={post.tips_title || "Wellness & Care"}
              className="bd-parallax-img w-full h-44 object-cover scale-105 will-change-transform"
            />
          </div>
        </div>

        {/* Conclusion */}
        <div className="bd-conclusion space-y-3 pt-2 border-t border-slate-200/80">
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#222922]">
            Conclusion
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {post.conclusion ||
              "Taking the first step with trusted specialists makes all the difference. Reach out to Miracle IVF Fertility Centre to schedule your personalized consultation today."}
          </p>
        </div>

        {/* Back Link */}
        <div className="pt-2">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-[#F3F6EC] hover:bg-[#E4ECD8] text-[#3E4732] px-5 py-2.5 text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Articles</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
