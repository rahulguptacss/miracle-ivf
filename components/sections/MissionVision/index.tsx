"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Target,
  Eye,
  FlaskConical,
  Users,
  ShieldCheck,
  Award,
  Sprout,
  HeartHandshake,
} from "lucide-react";
import type { MissionVisionBlock, MissionVisionSectionData } from "../../types";

const headerIcons: Record<string, React.ReactNode> = {
  target: <Target className="w-6 h-6 text-[#5B7523]" />,
  eye: <Eye className="w-6 h-6 text-[#5B7523]" />,
};

const pointIcons: Record<string, React.ReactNode> = {
  flask: <FlaskConical className="w-4 h-4 text-[#4A553B]" />,
  users: <Users className="w-4 h-4 text-[#4A553B]" />,
  shieldCheck: <ShieldCheck className="w-4 h-4 text-[#4A553B]" />,
  award: <Award className="w-4 h-4 text-[#4A553B]" />,
  sprout: <Sprout className="w-4 h-4 text-[#4A553B]" />,
  heartHandshake: <HeartHandshake className="w-4 h-4 text-[#4A553B]" />,
};

function BlockRow({
  block,
  imageFirst,
}: {
  block: MissionVisionBlock;
  imageFirst: boolean;
}) {
  const imageCol = (
    <motion.div
      initial={{ opacity: 0, x: imageFirst ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className={`lg:col-span-5 relative ${
        imageFirst ? "order-1" : "order-1 lg:order-2"
      }`}
    >
      {/* Green Corner Accents */}
      <div className="absolute -top-2 -left-2 w-16 h-16 border-t-4 border-l-4 border-[#84B33E] rounded-tl-3xl pointer-events-none" />
      <div className="absolute -bottom-2 -right-2 w-16 h-16 border-b-4 border-r-4 border-[#84B33E] rounded-br-3xl pointer-events-none" />

      <div className="rounded-3xl overflow-hidden shadow-md border-4 border-white">
        <img
          src={block.image}
          alt={`${block.title_line1} ${block.title_highlight}`}
          className="w-full h-60 sm:h-72 object-cover"
        />
      </div>
    </motion.div>
  );

  const contentCol = (
    <motion.div
      initial={{ opacity: 0, x: imageFirst ? 20 : -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className={`lg:col-span-7 space-y-5 ${
        imageFirst ? "order-2" : "order-2 lg:order-1"
      }`}
    >
      {/* Icon + Divider + Heading */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-[#EEF5DF] flex items-center justify-center shrink-0">
          {headerIcons[block.icon] || headerIcons.target}
        </div>
        <span className="h-8 w-px bg-slate-300" />
        <h2 className="text-2xl sm:text-4xl font-extrabold text-[#3E4732]">
          {block.title_line1}{" "}
          <span className="text-[#84B33E]">{block.title_highlight}</span>
        </h2>
      </div>

      {/* Description */}
      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
        {block.description}
      </p>

      {/* 3 Horizontal Points */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {block.points.map((pt, idx) => (
          <div
            key={pt.label}
            className={`flex items-center gap-3 ${
              idx < block.points.length - 1
                ? "sm:border-r sm:border-slate-200 sm:pr-4"
                : ""
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-[#E8F0D6] flex items-center justify-center shrink-0">
              {pointIcons[pt.icon] || pointIcons.flask}
            </div>
            <p className="text-xs font-bold text-[#222922] leading-snug">
              {pt.label}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {imageCol}
      {contentCol}
    </div>
  );
}

export default function MissionVision({
  data,
}: {
  data: MissionVisionSectionData;
}) {
  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        <BlockRow block={data.mission} imageFirst={true} />
        <BlockRow block={data.vision} imageFirst={false} />
      </div>
    </section>
  );
}
