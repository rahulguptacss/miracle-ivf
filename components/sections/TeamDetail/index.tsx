"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  HeartPulse,
  Microscope,
  Stethoscope,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import type { TeamMember } from "../../types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const statIcons = [
  <Award key="award" className="w-7 h-7 text-[#5B7523]" />,
  <Users key="users" className="w-7 h-7 text-[#5B7523]" />,
  <Target key="target" className="w-7 h-7 text-[#5B7523]" />,
  <Trophy key="trophy" className="w-7 h-7 text-[#5B7523]" />,
];

const teamIcons: Record<string, React.ReactNode> = {
  stethoscope: <Stethoscope className="w-5 h-5 text-[#5B7523]" />,
  heartPulse: <HeartPulse className="w-5 h-5 text-[#5B7523]" />,
  microscope: <Microscope className="w-5 h-5 text-[#5B7523]" />,
  award: <Award className="w-5 h-5 text-[#5B7523]" />,
};

export default function TeamDetail({
  member,
  allMembers,
}: {
  member: TeamMember;
  allMembers: TeamMember[];
}) {
  const statsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const els = gsap.utils.toArray<HTMLElement>(".td-stat-num");
        els.forEach((el) => {
          const raw = el.dataset.target || "0";
          const numeric = parseInt(raw.replace(/[^0-9]/g, ""), 10) || 0;
          const suffix = raw.replace(/[0-9,]/g, "");
          const obj = { val: 0 };

          gsap.to(obj, {
            val: numeric,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 90%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val).toLocaleString()}${suffix}`;
            },
          });
        });
      });
    },
    { scope: statsRef }
  );

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top 2-Column Doctor Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Portrait + Book CTA + Consultation Hours */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4 space-y-4"
          >
            <div className="rounded-3xl overflow-hidden bg-gradient-to-b from-[#F4F6EE] to-[#DDE8C6] border border-slate-200/70 shadow-sm">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-80 sm:h-96 object-cover object-top"
              />
            </div>

            <Link
              href="/contact"
              className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#5B6E36] hover:bg-[#4a5a2b] text-white px-6 py-3 text-xs sm:text-sm font-semibold shadow-sm transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book an Appointment</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {member.hours && (
              <div className="rounded-2xl bg-[#F4F6EE] border border-[#E4ECD8] p-5 space-y-3">
                <div className="flex items-center gap-2.5 pb-2 border-b border-slate-300/60">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#5B7523]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-extrabold text-[#222922]">
                    Consultation Hours
                  </h3>
                </div>
                <div className="space-y-2 text-xs">
                  {member.hours.map((h) => (
                    <div
                      key={h.day}
                      className="flex items-center justify-between text-slate-700"
                    >
                      <span className="font-bold">{h.day}</span>
                      <span>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column: Bio, Stats, About, Education, Experience, Specializations */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="space-y-2.5">
              <span className="inline-block rounded-full bg-[#5B6E36] text-white px-3.5 py-1 text-[11px] font-bold">
                {member.role}
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#222922]">
                {member.name}
              </h2>
              <p className="text-xs sm:text-sm font-bold text-[#3E4732]">
                {member.qualification}
                {member.experience ? `  |  ${member.experience}` : ""}
              </p>
              {member.bio && (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                  {member.bio}
                </p>
              )}
            </div>

            {/* 4-Stat Bar */}
            {member.stats && (
              <div
                ref={statsRef}
                className="rounded-2xl bg-[#F4F6EE] border border-[#E4ECD8] p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center"
              >
                {member.stats.map((st, idx) => (
                  <div
                    key={st.label}
                    className={`space-y-1 ${
                      idx < member.stats!.length - 1
                        ? "sm:border-r sm:border-slate-300/60"
                        : ""
                    }`}
                  >
                    <div className="flex justify-center">
                      {statIcons[idx % statIcons.length]}
                    </div>
                    <p
                      data-target={st.value}
                      className={`td-stat-num text-2xl sm:text-3xl font-serif font-bold ${
                        idx === 2 ? "text-[#5B7523]" : "text-[#222922]"
                      }`}
                    >
                      {st.value}
                    </p>
                    <p className="text-xs font-medium text-slate-600">{st.label}</p>
                  </div>
                ))}
              </div>
            )}

            {/* About Doctor */}
            {member.about && (
              <div className="space-y-2">
                <div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#222922]">
                    About {member.name}
                  </h3>
                  <span className="block w-14 h-0.5 bg-[#84B33E] mt-1" />
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                  {member.about}
                </p>
              </div>
            )}

            {/* Education, Clinical Experience & Specializations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-5">
                {member.education && (
                  <div className="space-y-3">
                    <div className="rounded-xl bg-[#F4F6EE] px-4 py-2.5 flex items-center gap-2.5">
                      <GraduationCap className="w-5 h-5 text-[#5B7523]" />
                      <h4 className="text-sm font-serif font-bold text-[#222922]">
                        Education &amp; Qualifications
                      </h4>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-5 marker:text-[#5B7523]">
                      {member.education.map((ed) => (
                        <li key={ed}>{ed}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {member.clinical_experience && (
                  <div className="space-y-3">
                    <div className="rounded-xl bg-[#F4F6EE] px-4 py-2.5 flex items-center gap-2.5">
                      <Briefcase className="w-5 h-5 text-[#5B7523]" />
                      <h4 className="text-sm font-serif font-bold text-[#222922]">
                        Clinical Experience
                      </h4>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-5 marker:text-[#5B7523]">
                      {member.clinical_experience.map((exp) => (
                        <li key={exp}>{exp}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {member.specializations && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-[#F4F6EE] px-4 py-2.5 flex items-center gap-2.5">
                    <Target className="w-5 h-5 text-[#5B7523]" />
                    <h4 className="text-sm font-serif font-bold text-[#222922]">
                      Areas of Specialization
                    </h4>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-700 pl-1">
                    {member.specializations.map((sp) => (
                      <li key={sp} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#7DA63B] shrink-0 mt-0.5" />
                        <span>{sp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Other Team Members */}
        <div className="space-y-8 pt-4">
          <div className="flex items-center justify-center gap-4">
            <span className="w-16 sm:w-28 h-px bg-[#A4C373]" />
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#222922] text-center">
              Other Team Members
            </h3>
            <span className="w-16 sm:w-28 h-px bg-[#A4C373]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allMembers.slice(0, 4).map((m) => (
              <Link
                key={m.slug}
                href={`/team/${m.slug}`}
                className="group rounded-2xl bg-white border border-slate-100 overflow-hidden shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="relative h-52 bg-gradient-to-b from-[#F4F6EE] to-[#DDE8C6] overflow-hidden">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="relative z-10 -mt-5 rounded-t-2xl bg-white/95 px-4 pt-0 pb-4 space-y-1.5">
                  <div className="relative -top-6 -mb-4 flex justify-center">
                    <div className="w-11 h-11 rounded-full bg-[#EAF2D8] border-4 border-white flex items-center justify-center shadow-sm">
                      {teamIcons[m.icon] || teamIcons.stethoscope}
                    </div>
                  </div>
                  <h4 className="text-sm font-extrabold text-[#3E4732]">
                    {m.name}
                  </h4>
                  <p className="text-[11px] font-medium text-slate-600">
                    {m.role}
                  </p>
                  <div className="inline-block rounded-full bg-[#E8F0D6] px-3 py-0.5 text-[10px] font-semibold text-[#3E4732]">
                    {m.qualification}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
