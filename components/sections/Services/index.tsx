"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FlaskConical,
  Microscope,
  Snowflake,
  Sparkles,
  HeartPulse,
  Baby,
  Dna,
  ShieldCheck,
} from "lucide-react";
import type { ServicesSectionData } from "../../types";

const serviceIcons: Record<string, React.ReactNode> = {
  flask: <FlaskConical className="w-5 h-5" />,
  microscope: <Microscope className="w-5 h-5" />,
  snowflake: <Snowflake className="w-5 h-5" />,
  sparkles: <Sparkles className="w-5 h-5" />,
  heartPulse: <HeartPulse className="w-5 h-5" />,
  baby: <Baby className="w-5 h-5" />,
  dna: <Dna className="w-5 h-5" />,
  shieldCheck: <ShieldCheck className="w-5 h-5" />,
};

export default function Services({
  data,
  showButton = true,
  limit,
}: {
  data: ServicesSectionData;
  showButton?: boolean;
  limit?: number;
}) {
  const items = limit ? data.items.slice(0, limit) : data.items;
  return (
    <section className="py-14 sm:py-20 bg-[#FAFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-6 space-y-2">
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#A4C373]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#3E4732]">
                {data.eyebrow}
              </p>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#3E4732] leading-tight">
              {data.title_line1}
              <br />
              Treatments &{" "}
              <span className="text-[#A4C373]">{data.title_highlight}</span>
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {data.description}
            </p>
            {showButton && (
              <Link
                href={data.button_link}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#4B5338] hover:bg-[#3c432d] text-white pl-5 pr-1.5 py-1.5 text-xs font-semibold transition-colors"
              >
                <span>{data.button_text}</span>
                <span className="w-6 h-6 rounded-full bg-[#B6CE89] text-[#222922] flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Link>
            )}
          </div>
        </div>

        {/* 4x2 Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, idx) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative rounded-2xl border border-slate-200/80 bg-white text-[#222922] hover:bg-[#5B6448] hover:border-[#5B6448] hover:text-white hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              <Link
                href={`/services/${item.slug}`}
                className="relative z-10 flex flex-col justify-between h-full p-6"
              >
              <img
                src={item.image || "/images/services-embryo.png"}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-45 transition-opacity duration-300 pointer-events-none"
              />

              <div className="relative z-10 space-y-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[#E8F1D5] text-[#3E4732] border border-transparent group-hover:bg-white/20 group-hover:border-white/40 group-hover:text-white transition-all duration-300">
                  {serviceIcons[item.icon] || serviceIcons.flask}
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-extrabold transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 group-hover:text-white/90 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <span className="inline-flex w-8 h-8 rounded-full bg-[#C5D89D] text-[#222922] items-center justify-center group-hover:scale-105 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
