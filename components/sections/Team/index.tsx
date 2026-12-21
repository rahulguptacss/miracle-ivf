"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Stethoscope, HeartPulse, Microscope, Award } from "lucide-react";
import type { TeamSectionData } from "../../types";

const teamIcons: Record<string, React.ReactNode> = {
  stethoscope: <Stethoscope className="w-6 h-6 text-[#5B7523]" />,
  heartPulse: <HeartPulse className="w-6 h-6 text-[#5B7523]" />,
  microscope: <Microscope className="w-6 h-6 text-[#5B7523]" />,
  award: <Award className="w-6 h-6 text-[#5B7523]" />,
};

export default function Team({
  data,
  limit,
}: {
  data: TeamSectionData;
  limit?: number;
}) {
  const members = limit ? data.members.slice(0, limit) : data.members;

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-3">
            <span className="w-12 h-px bg-[#A4C373]" />
            <Heart className="w-3.5 h-3.5 text-[#84A94C] fill-[#84A94C]" />
            <span className="w-12 h-px bg-[#A4C373]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3E4732]">
            {data.title_line1}{" "}
            <span className="text-[#A4C373]">{data.title_highlight}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {data.subtitle}
          </p>
          <span className="block w-14 h-1 rounded-full bg-[#84B33E] mx-auto" />
        </div>

        {/* 4-Column Doctor Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member, idx) => (
            <motion.div
              key={member.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group rounded-2xl bg-white border border-slate-100 overflow-hidden shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-300 text-center"
            >
              <Link href={`/team/${member.slug}`} className="block">
              {/* Portrait + Soft Sage Backdrop */}
              <div className="relative h-64 bg-gradient-to-b from-[#F4F6EE] to-[#DDE8C6] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Overlapping White Info Box + Icon Badge */}
              <div className="relative z-10 -mt-6 rounded-t-2xl bg-white/95 backdrop-blur-xs px-4 pt-0 pb-5 space-y-2">
                <div className="relative -top-7 -mb-5 flex justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#EAF2D8] border-4 border-white flex items-center justify-center shadow-sm">
                    {teamIcons[member.icon] || teamIcons.stethoscope}
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-[#3E4732]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-600">
                    {member.role}
                  </p>
                </div>

                <div className="inline-block rounded-full bg-[#E8F0D6] px-3.5 py-1 text-[10px] font-semibold text-[#3E4732]">
                  {member.qualification}
                </div>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
