"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, Lock } from "lucide-react";

interface LegalProps {
  title: string;
  activeHref: string;
  sections: { heading: string; body: string }[];
}

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy", icon: "lock" },
  { label: "Terms & Conditions", href: "/terms-conditions", icon: "file" },
];

export default function Legal({ title, activeHref, sections }: LegalProps) {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sticky Legal Sidebar */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 self-start rounded-2xl bg-[#F7F9F2] border border-[#E4ECD8] overflow-hidden shadow-xs">
          <div className="bg-[#5B6E36] text-white px-5 py-3">
            <h3 className="text-base font-serif font-bold">Legal</h3>
          </div>
          <nav className="p-3 space-y-1.5">
            {legalLinks.map((item) => {
              const isActive = item.href === activeHref;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[#EEF5DF] text-[#3E4732] font-bold"
                      : "text-slate-600 hover:bg-white hover:text-[#3E4732]"
                  }`}
                >
                  {item.icon === "lock" ? (
                    <Lock className="w-4 h-4 text-[#5B7523] shrink-0" />
                  ) : (
                    <FileText className="w-4 h-4 text-[#5B7523] shrink-0" />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Right Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-9 rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-10 space-y-6"
        >
          <div>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#222922]">
              {title}
            </h2>
            <span className="block w-24 h-0.5 bg-[#84B33E] mt-2" />
          </div>

          <div className="divide-y divide-slate-200/70">
            {sections.map((sec) => (
              <div key={sec.heading} className="py-5 first:pt-2 last:pb-2 space-y-2">
                <h3 className="text-base sm:text-lg font-extrabold text-[#222922]">
                  {sec.heading}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
