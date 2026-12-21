"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface BreadcrumbProps {
  title: string;
  subtitle?: string;
  current: string;
  parent?: { label: string; href: string };
}

export default function Breadcrumb({
  title,
  current,
  parent,
}: BreadcrumbProps) {
  return (
    <section className="bg-gradient-to-r from-[#EBF2EC] via-[#F2F4EE] to-[#F7ECE3] border-b border-slate-200/60 py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-2"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#495535] tracking-tight">
            {title}
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium text-slate-500">
            <Link href="/" className="hover:text-[#546141] transition-colors">
              Home
            </Link>
            {parent && (
              <>
                <span>/</span>
                <Link
                  href={parent.href}
                  className="hover:text-[#546141] transition-colors"
                >
                  {parent.label}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-[#495535] font-semibold">{current}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
