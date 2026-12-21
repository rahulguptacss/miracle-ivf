"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, PhoneCall, MailOpen, CheckCircle2 } from "lucide-react";
import type { ContactSectionData } from "../../types";

const cardIcons: Record<string, React.ReactNode> = {
  mapPin: <MapPin className="w-8 h-8 text-[#7DA63B]" strokeWidth={1.7} />,
  phone: <PhoneCall className="w-8 h-8 text-[#7DA63B]" strokeWidth={1.7} />,
  mail: <MailOpen className="w-8 h-8 text-[#7DA63B]" strokeWidth={1.7} />,
};

export default function Contact({ data }: { data: ContactSectionData }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top 3-Column Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl bg-white border border-slate-200/80 shadow-sm p-6 text-center space-y-2.5 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-center">
                {cardIcons[card.icon] || cardIcons.mapPin}
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#222922]">
                {card.title}
              </h3>
              <div className="space-y-0.5 text-xs text-slate-600">
                {card.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Map + Appointment Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Left Map */}
          <div className="lg:col-span-6 h-72 sm:h-96 rounded-2xl overflow-hidden border border-slate-200/70">
            <iframe
              src={data.map_url}
              title="Clinic Location"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Right Form */}
          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF5DF] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#5B7523]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5B7523]" />
                {data.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222922]">
                {data.title}
              </h2>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-3 rounded-2xl bg-[#F5F6F1] p-6">
                <CheckCircle2 className="w-10 h-10 text-[#5B7523] mx-auto" />
                <h3 className="text-base font-extrabold text-[#222922]">
                  Appointment Request Received
                </h3>
                <p className="text-xs text-slate-600">
                  Thank you for reaching out. Our care coordinator will contact
                  you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center justify-center rounded-full bg-[#3E5118] text-white px-5 py-2 text-xs font-semibold cursor-pointer"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    required
                    type="text"
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-slate-200 bg-[#FAFBF7] px-3.5 py-2.5 text-xs focus:border-[#5B7523] focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone No."
                    className="w-full rounded-xl border border-slate-200 bg-[#FAFBF7] px-3.5 py-2.5 text-xs focus:border-[#5B7523] focus:outline-none"
                  />
                </div>

                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-slate-200 bg-[#FAFBF7] px-3.5 py-2.5 text-xs focus:border-[#5B7523] focus:outline-none"
                />

                <textarea
                  rows={4}
                  placeholder="Your Message"
                  className="w-full rounded-xl border border-slate-200 bg-[#FAFBF7] px-3.5 py-2.5 text-xs focus:border-[#5B7523] focus:outline-none"
                />

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#3E5118] hover:bg-[#314112] text-white py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  {data.button_text}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
