"use client";

import React from "react";
import { motion } from "framer-motion";
import { Eye, Award, Sprout, HeartHandshake } from "lucide-react";
import type { MissionVisionBlock } from "../../types";

const pointIcons: Record<string, React.ReactNode> = {
  award: <Award className="w-4 h-4 text-[#4A553B]" />,
  sprout: <Sprout className="w-4 h-4 text-[#4A553B]" />,
  heartHandshake: <HeartHandshake className="w-4 h-4 text-[#4A553B]" />,
};

export default function Vision({ data }: { data: MissionVisionBlock }) {
  return (
    <section className="pt-8 sm:pt-10 pb-14 sm:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-5 order-2 lg:order-1"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#EEF5DF] flex items-center justify-center shrink-0">
              <Eye className="w-6 h-6 text-[#5B7523]" />
            </div>
            <span className="h-8 w-px bg-slate-300" />
            <div>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#3E4732]">
                {data.title_line1}{" "}
                <span className="text-[#84B33E]">{data.title_highlight}</span>
              </h2>
              <span className="block w-14 h-0.5 rounded-full bg-[#84B33E] mt-1.5" />
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
            {data.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {data.points.map((pt, idx) => (
              <div
                key={pt.label}
                className={`flex items-center gap-3 ${
                  idx < data.points.length - 1
                    ? "sm:border-r sm:border-slate-200 sm:pr-4"
                    : ""
                }`}
              >
                <div className="w-9 h-9 rounded-lg bg-[#E8F0D6] flex items-center justify-center shrink-0">
                  {pointIcons[pt.icon] || pointIcons.award}
                </div>
                <p className="text-xs font-bold text-[#222922] leading-snug">
                  {pt.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 relative order-1 lg:order-2"
        >
          <div className="absolute -top-2 -right-2 w-16 h-16 border-t-4 border-r-4 border-[#84B33E] rounded-tr-3xl pointer-events-none" />
          <div className="absolute -bottom-2 -left-2 w-16 h-16 border-b-4 border-l-4 border-[#84B33E] rounded-bl-3xl pointer-events-none" />
          <div className="rounded-3xl overflow-hidden shadow-md border-4 border-white">
            <img
              src={data.image}
              alt={`${data.title_line1} ${data.title_highlight}`}
              className="w-full h-60 sm:h-72 object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
