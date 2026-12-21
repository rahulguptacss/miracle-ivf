
"use client";

import React from "react";
import { motion } from "framer-motion";
import type { AwardsSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Decorative Laurel Leaf */
function Laurel({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 80 100"
      fill="none"
      aria-hidden="true"
      className={`${className} ${flip ? "-scale-x-100" : ""}`}
    >
      <g fill="currentColor">
        <path
          d="M72 94C38 84 13 53 22 12"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M22 24C10 17 14 7 22 1C27 10 29 17 22 24Z" />
        <path d="M20 37C7 34 2 24 5 16C16 19 22 27 20 37Z" />
        <path d="M22 39C21 27 29 20 36 18C37 29 31 36 22 39Z" />
        <path d="M27 52C12 51 5 42 5 34C18 35 26 43 27 52Z" />
        <path d="M28 53C25 40 32 33 40 29C43 40 37 49 28 53Z" />
        <path d="M36 67C21 69 12 61 10 52C23 51 33 57 36 67Z" />
        <path d="M36 66C30 54 36 45 43 40C48 51 45 61 36 66Z" />
        <path d="M49 80C35 85 24 79 19 70C32 66 44 71 49 80Z" />
        <path d="M49 79C40 69 43 59 50 52C58 63 57 73 49 79Z" />
        <path d="M65 91C51 98 39 94 32 86C45 79 57 83 65 91Z" />
        <path d="M64 90C53 82 53 71 58 63C69 71 72 82 64 90Z" />
      </g>
    </svg>
  );
}

export default function Awards({
  data,
}: {
  data: AwardsSectionData;
}) {
  return (
    <section className="relative overflow-hidden bg-[#F8F9F2] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ================= OVERVIEW SECTION ================= */}

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16 lg:px-10">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative lg:col-span-6"
          >
            {/* Background Decorative Leaf */}
            <Laurel
              flip
              className="pointer-events-none absolute -right-6 -top-8 h-64 w-44 rotate-[18deg] text-[#849A42] opacity-[0.07]"
            />

            <div className="relative z-10">

              {/* Eyebrow */}
              <div className="mb-4 flex items-center gap-5">
                <p className="text-sm font-bold uppercase tracking-wide text-[#435323] sm:text-base">
                  {data.eyebrow}
                </p>

                <span className="h-[2px] w-20 bg-[#65752E] sm:w-28" />
              </div>

              {/* Main Heading */}
              <h2 className="max-w-[560px] font-serif text-[38px] font-bold leading-[1.08] tracking-[-0.025em] text-[#34421C] sm:text-5xl lg:text-[64px]">
                {data.title}
              </h2>

              {/* Green Underline */}
              <span className="mb-6 mt-5 block h-[5px] w-24 rounded-full bg-[#7E941F]" />

              {/* Description */}
              <p className="max-w-[560px] text-[15px] leading-[1.7] text-[#30342D] sm:text-[17px]">
                {data.description}
              </p>

            </div>
          </motion.div>

          {/* Right Overview Image */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative mx-auto w-full max-w-[540px] lg:col-span-6"
          >
            {/* Green Decorative Background */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-[55%] w-[52%] rounded-[30px] bg-[#7B901F] sm:-right-4 sm:-top-4"
            />

            {/* Main Image */}
            <div className="group relative overflow-hidden rounded-[30px] border-[3px] border-white bg-[#EEF1E4] shadow-[0_12px_30px_rgba(65,80,30,0.08)] sm:rounded-[40px]">
              <img
                src={data.overview_image}
                alt={data.title}
                className="aspect-[1.16/1] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

        </div>

        {/* ================= AWARDS SECTION HEADING ================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-8 mt-12 flex items-center justify-center gap-2 sm:mb-10 sm:mt-16 sm:gap-4 lg:gap-6"
        >
          {/* Left Line */}
          <span className="hidden h-[1.5px] w-16 bg-[#8A9B43] sm:block lg:w-20" />

          {/* Left Laurel */}
          <Laurel className="h-12 w-9 shrink-0 text-[#81952B] sm:h-[75px] sm:w-[65px]" />

          {/* Heading */}
          <h3 className="text-center font-serif text-[24px] font-bold leading-tight text-[#34421C] sm:text-[34px] lg:text-[42px]">
            {data.list_title}
          </h3>

          {/* Right Laurel */}
          <Laurel
            flip
            className="h-12 w-9 shrink-0 text-[#81952B] sm:h-[75px] sm:w-[65px]"
          />

          {/* Right Line */}
          <span className="hidden h-[1.5px] w-16 bg-[#8A9B43] sm:block lg:w-20" />
        </motion.div>

        {/* ================= AWARDS CARDS ================= */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {data.items.map((item, idx) => (
            <motion.article
              key={`${item.title}-${idx}`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: (idx % 4) * 0.12,
                ease: EASE,
              }}
              className="group flex h-full flex-col overflow-hidden rounded-[26px] border-[3px] border-white bg-[#F7F8EE] shadow-[0_6px_12px_rgba(61,76,25,0.12)] transition-shadow duration-500 hover:shadow-[0_15px_35px_rgba(61,76,25,0.18)]"
            >

              {/* Award Image */}
              <div className="relative aspect-[1.1/1] overflow-hidden bg-[#E8ECD9]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />
              </div>

              {/* Award Content */}
              <div className="relative flex min-h-[128px] flex-1 flex-col items-center justify-center px-11 py-4 text-center">

                {/* Left Decorative Laurel */}
                <Laurel className="pointer-events-none absolute left-2 top-1/2 h-[72px] w-[39px] -translate-y-1/2 text-[#879C38]" />

                {/* Right Decorative Laurel */}
                <Laurel
                  flip
                  className="pointer-events-none absolute right-2 top-1/2 h-[72px] w-[39px] -translate-y-1/2 text-[#879C38]"
                />

                {/* Award Title */}
                <h4 className="relative z-10 flex min-h-[44px] items-center justify-center text-[15px] font-bold leading-[1.35] text-[#22251E] sm:text-base">
                  {item.title}
                </h4>

                {/* Award Year */}
                <span className="relative z-10 mt-3 inline-flex min-w-[92px] items-center justify-center rounded-full bg-[#7E941F] px-5 py-1 text-sm font-bold leading-5 text-white shadow-sm">
                  {item.year}
                </span>

              </div>

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}
