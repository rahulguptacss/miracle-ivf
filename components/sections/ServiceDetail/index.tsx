"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  ClipboardList,
  FlaskConical,
  HeartHandshake,
  PhoneCall,
  Sprout,
  Users,
} from "lucide-react";
import type { ServiceItem } from "../../types";

const careIcons = [
  <ClipboardList key="plan" className="w-5 h-5 text-[#5B7523]" />,
  <FlaskConical key="lab" className="w-5 h-5 text-[#5B7523]" />,
  <Users key="team" className="w-5 h-5 text-[#5B7523]" />,
  <HeartHandshake key="care" className="w-5 h-5 text-[#5B7523]" />,
];

export default function ServiceDetail({
  service,
  allServices,
}: {
  service: ServiceItem;
  allServices: ServiceItem[];
}) {
  const careItems = service.care_items || [
    {
      title: "Personalized Treatment Plan",
      desc: `A detailed evaluation and customized ${service.title} plan based on your unique fertility needs.`,
    },
    {
      title: "Advanced Laboratory Support",
      desc: "State-of-the-art embryology lab for safe and precise fertilization and embryo development.",
    },
    {
      title: "Expert Medical Team",
      desc: `Care and guidance from experienced fertility specialists throughout your ${service.title} journey.`,
    },
    {
      title: "Ongoing Support & Care",
      desc: "Continuous monitoring, counseling, and emotional support at every step of the treatment.",
    },
  ];

  const galleryImages = service.gallery_images || [
    "/images/why-choose-lab.png",
    "/images/vision.png",
  ];

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Sticky Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 self-start space-y-6">
          {/* Treatments List */}
          <div className="rounded-2xl bg-[#F3F6EC] border border-[#E4ECD8] p-5 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-slate-300/60">
              <div className="w-8 h-8 rounded-full bg-[#5B7523] text-white flex items-center justify-center">
                <Sprout className="w-4 h-4" />
              </div>
              <h3 className="text-base font-serif font-bold text-[#222922]">
                Our Treatments
              </h3>
            </div>

            <div className="space-y-2">
              {allServices.map((item) => {
                const isActive = item.slug === service.slug;
                return (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                      isActive
                        ? "bg-[#5B7523] text-white shadow-xs"
                        : "bg-white text-[#222922] hover:bg-[#E8F0D6]"
                    }`}
                  >
                    <span>{item.title}</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Need Help Expert Card */}
          <div className="rounded-2xl bg-[#5B7523] text-white overflow-hidden shadow-md text-center">
            <div className="h-44 bg-[#DDE8C6] overflow-hidden">
              <img
                src="/team/t1.png"
                alt="Fertility Expert"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="relative -mt-6 flex justify-center">
              <div className="w-12 h-12 rounded-full bg-white text-[#5B7523] flex items-center justify-center shadow-md">
                <PhoneCall className="w-5 h-5" />
              </div>
            </div>
            <div className="p-5 pt-3 space-y-3">
              <p className="text-sm font-bold leading-snug">
                Need Help? Talk to Our Fertility Expert
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#F3F6EC] text-[#3E4732] px-5 py-2 text-xs font-bold transition-colors"
              >
                <span>Contact Us Today</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Right Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-8 space-y-7"
        >
          {/* Hero Image */}
          <div className="rounded-3xl overflow-hidden shadow-md border border-slate-100">
            <img
              src={service.image || "/about/2.png"}
              alt={service.title}
              className="w-full h-64 sm:h-80 object-cover"
            />
          </div>

          {/* Title & Intro */}
          <div className="space-y-3">
            <div>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#222922]">
                {service.title}
              </h2>
              <span className="block w-14 h-0.5 bg-[#84B33E] mt-1.5" />
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {service.intro || service.description}
            </p>
          </div>

          {/* Callout Box */}
          <div className="rounded-2xl bg-[#F3F6EC] border border-[#E4ECD8] p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5 text-[#5B7523]" />
            </div>
            <span className="h-8 w-px bg-slate-300/80 shrink-0" />
            <p className="text-xs sm:text-sm font-semibold text-[#222922] leading-relaxed">
              {service.callout ||
                `${service.title} offers hope for couples facing fertility challenges with advanced medical expertise and a personalized approach.`}
            </p>
          </div>

          {/* How It Can Help You */}
          <div className="space-y-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#222922]">
                {service.help_title || `How ${service.title} Can Help You`}
              </h3>
              <span className="block w-14 h-0.5 bg-[#84B33E] mt-1.5" />
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {service.help_body ||
                `${service.title} is a proven fertility solution tailored to your diagnosis. With modern embryology technology and our experienced medical team, we help maximize your chances of a healthy pregnancy.`}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {galleryImages.map((imgSrc, i) => (
                <div
                  key={`${imgSrc}-${i}`}
                  className="rounded-2xl overflow-hidden border border-slate-100 shadow-xs"
                >
                  <img
                    src={imgSrc}
                    alt={`${service.title} ${i + 1}`}
                    className="w-full h-48 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Comprehensive Care Includes */}
          <div className="space-y-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#222922]">
                {service.care_title ||
                  `Our Comprehensive ${service.title} Care Includes`}
              </h3>
              <span className="block w-14 h-0.5 bg-[#84B33E] mt-1.5" />
            </div>

            <div className="space-y-4">
              {careItems.map((item, idx) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl bg-[#FAFBF7] border border-slate-200/70 p-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EEF5DF] flex items-center justify-center shrink-0">
                    {careIcons[idx % careIcons.length]}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#222922]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
