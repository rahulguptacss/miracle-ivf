
"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  LockKeyhole,
  Mail,
  MessageSquare,
  MessagesSquare,
  PhoneCall,
  Stethoscope,
  User,
  UserRound,
} from "lucide-react";

import type { AppointmentSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

const benefitIcons: Record<string, React.ReactNode> = {
  users: <UserRound className="h-10 w-10" strokeWidth={1.7} />,
  calendar: <CalendarDays className="h-10 w-10" strokeWidth={1.7} />,
  message: <MessagesSquare className="h-10 w-10" strokeWidth={1.7} />,
  lock: <LockKeyhole className="h-10 w-10" strokeWidth={1.7} />,
};

const inputClass =
  "w-full min-w-0 h-[44px] rounded-[9px] border border-[#C5C7BF] bg-[#FCFCFC] px-4 text-[14px] text-[#252525] placeholder:text-[#626262] outline-none transition-all duration-300 focus:border-[#63851C] focus:ring-2 focus:ring-[#63851C]/10";

const labelClass =
  "mb-2 flex items-center gap-2.5 text-[15px] font-bold leading-tight text-[#161916]";

const iconClass = "h-[23px] w-[23px] shrink-0 text-[#63851C]";

export default function Appointment({
  data,
}: {
  data: AppointmentSectionData;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [selectedTime, setSelectedTime] = useState("");
  const [timeOpen, setTimeOpen] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [typeOpen, setTypeOpen] = useState(false);
  const [today, setToday] = useState("");
  const timeRef = useRef<HTMLDivElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
    const handleClickOutside = (e: MouseEvent) => {
      if (timeRef.current && !timeRef.current.contains(e.target as Node)) {
        setTimeOpen(false);
      }
      if (typeRef.current && !typeRef.current.contains(e.target as Node)) {
        setTypeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedTime || !selectedType) return;

    // Connect your appointment booking API here.
    // This currently displays a frontend demo state.
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setSelectedTime("");
    setSelectedType("");
  };

  return (
    <section className="relative overflow-hidden bg-white py-8 sm:py-10 lg:py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-[34%_minmax(0,1fr)] lg:gap-9 lg:px-8">

        {/* ================= LEFT COLUMN ================= */}

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="min-w-0"
        >

          {/* Left Heading */}
          <div className="relative mb-7 pl-7 sm:pl-9">

            <span className="absolute bottom-1 left-0 top-1 w-[8px] rounded-full bg-[#91BC24]" />

            <h2 className="font-serif font-bold leading-[1.1] tracking-[-0.025em] text-[#253615]">

              <span className="block text-2xl sm:text-[26px] lg:text-[28px]">
                {data.why_title_line1}
              </span>

              <span className="mt-1 block text-3xl text-[#405C1D] sm:text-[32px] lg:text-[34px]">
                {data.why_title_line2}
              </span>

            </h2>
          </div>

          {/* Benefit Cards */}
          <div className="space-y-3">

            {data.benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                  ease: EASE,
                }}
                whileHover={{ x: 4 }}
                className="group flex min-h-[58px] items-center gap-3.5 rounded-2xl bg-[#F5F8E8] px-4 py-2.5 transition-colors duration-300 hover:bg-[#EDF3DC] sm:px-5"
              >

                {/* Benefit Icon */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center text-[#66891C]">
                  {benefitIcons[benefit.icon] ||
                    benefitIcons.users}
                </div>

                {/* Vertical Divider */}
                <span className="h-7 w-px shrink-0 bg-[#A9BD76]" />

                {/* Benefit Title */}
                <p className="text-sm font-bold leading-snug text-[#171B13] sm:text-[15px]">
                  {benefit.title}
                </p>

              </motion.div>
            ))}

          </div>

          {/* Baby Feet Image */}
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative mx-auto mt-3 w-full max-w-[280px]"
          >
            <img
              src={data.bottom_image}
              alt="Miracle IVF Care"
              className="block h-auto w-full object-contain"
              loading="lazy"
            />
          </motion.div>

        </motion.div>

        {/* ================= RIGHT FORM COLUMN ================= */}

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative mt-4 min-w-0 rounded-[28px] border border-[#A8B38A] bg-white px-4 pb-5 pt-6 shadow-[0_10px_25px_rgba(61,82,20,0.09)] sm:px-6 sm:pb-6 lg:mt-4 lg:px-7"
        >

          {/* Floating Calendar Badge */}
          <div className="absolute -top-7 left-1/2 z-20 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-gradient-to-b from-[#648D0B] to-[#426600] text-white shadow-[0_5px_12px_rgba(65,90,20,0.15)]">

            <CalendarDays
              className="h-6 w-6"
              strokeWidth={1.7}
            />

          </div>

          {/* Form Heading */}
          <div className="mb-5 mt-1 rounded-full bg-gradient-to-r from-[#365700] via-[#486D08] to-[#365700] px-4 py-2.5 text-center sm:px-6">

            <h3 className="font-serif text-xl font-bold leading-tight text-white sm:text-2xl">
              {data.form_title}
            </h3>

          </div>

          {submitted ? (

            /* ================= DEMO SUBMISSION STATE ================= */

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex min-h-[440px] flex-col items-center justify-center rounded-[20px] bg-[#F5F8E8] px-6 py-12 text-center"
            >

              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#E6EFD1]">
                <CheckCircle2 className="h-12 w-12 text-[#63851C]" />
              </div>

              <h4 className="font-serif text-3xl font-bold text-[#365700]">
                Form Completed
              </h4>

              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#626B55]">
                Your form is complete. This is a preview;
                no appointment has been booked yet.
              </p>

              <button
                type="button"
                onClick={resetForm}
                className="mt-7 cursor-pointer rounded-full bg-[#486D08] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#365700]"
              >
                Book Another Appointment
              </button>

            </motion.div>

          ) : (

            /* ================= APPOINTMENT FORM ================= */

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name & Phone */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">

                <div className="min-w-0">
                  <label htmlFor="appointment-name" className={labelClass}>
                    <User className={iconClass} />

                    <span>
                      Your Name <span className="text-red-600">*</span>
                    </span>
                  </label>

                  <input
                    id="appointment-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>

                <div className="min-w-0">
                  <label htmlFor="appointment-phone" className={labelClass}>
                    <PhoneCall className={iconClass} />

                    <span>
                      Phone Number <span className="text-red-600">*</span>
                    </span>
                  </label>

                  <input
                    id="appointment-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={15}
                    onInput={(e) => {
                      e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "");
                    }}
                    required
                    autoComplete="tel"
                    placeholder="Enter your phone number"
                    className={inputClass}
                  />
                </div>

              </div>

              {/* Email & Date */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">

                <div className="min-w-0">
                  <label htmlFor="appointment-email" className={labelClass}>
                    <Mail className={iconClass} />
                    <span>Email Address</span>
                  </label>

                  <input
                    id="appointment-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    className={inputClass}
                  />
                </div>

                <div className="min-w-0">
                  <label htmlFor="appointment-date" className={labelClass}>
                    <CalendarDays className={iconClass} />

                    <span>
                      Preferred Date <span className="text-red-600">*</span>
                    </span>
                  </label>

                  <input
                    id="appointment-date"
                    name="preferredDate"
                    type="date"
                    min={today || undefined}
                    required
                    className={`${inputClass} cursor-pointer`}
                  />
                </div>

              </div>

              {/* Preferred Time & Consultation Type */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">

                <div className="min-w-0">

                  <label htmlFor="appointment-time" className={labelClass}>
                    <Clock className={iconClass} />

                    <span>
                      Preferred Time <span className="text-red-600">*</span>
                    </span>
                  </label>

                  <div className="relative" ref={timeRef}>
                    <button
                      type="button"
                      onClick={() => setTimeOpen((prev) => !prev)}
                      className={`${inputClass} flex items-center justify-between text-left cursor-pointer ${
                        timeOpen ? "border-[#5B7523] ring-2 ring-[#5B7523]/15" : ""
                      }`}
                    >
                      <span className={selectedTime ? "text-[#222922]" : "text-slate-400"}>
                        {selectedTime || "Select time"}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#222922] transition-transform duration-200 ${
                          timeOpen ? "rotate-180 text-[#5B7523]" : ""
                        }`}
                      />
                    </button>
                    <input type="hidden" name="preferredTime" value={selectedTime} required />
                    {timeOpen && (
                      <div className="absolute left-0 right-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-[#D4E2B8] bg-white py-1 shadow-lg">
                        {data.time_slots.map((time) => {
                          const isSelected = selectedTime === time;
                          return (
                            <button
                              key={time}
                              type="button"
                              onClick={() => {
                                setSelectedTime(time);
                                setTimeOpen(false);
                              }}
                              className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-[#F3F6EC] text-[#5B7523] font-bold"
                                  : "text-slate-700 hover:bg-[#FAFBF7]"
                              }`}
                            >
                              <span>{time}</span>
                              {isSelected && <Check className="h-3.5 w-3.5 text-[#5B7523]" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                </div>

                <div className="min-w-0">

                  <label htmlFor="appointment-type" className={labelClass}>
                    <Stethoscope className={iconClass} />

                    <span>
                      Consultation Type <span className="text-red-600">*</span>
                    </span>
                  </label>

                  <div className="relative" ref={typeRef}>
                    <button
                      type="button"
                      onClick={() => setTypeOpen((prev) => !prev)}
                      className={`${inputClass} flex items-center justify-between text-left cursor-pointer ${
                        typeOpen ? "border-[#5B7523] ring-2 ring-[#5B7523]/15" : ""
                      }`}
                    >
                      <span className={selectedType ? "text-[#222922]" : "text-slate-400"}>
                        {selectedType || "Select consultation"}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#222922] transition-transform duration-200 ${
                          typeOpen ? "rotate-180 text-[#5B7523]" : ""
                        }`}
                      />
                    </button>
                    <input type="hidden" name="consultationType" value={selectedType} required />
                    {typeOpen && (
                      <div className="absolute left-0 right-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-[#D4E2B8] bg-white py-1 shadow-lg">
                        {data.consultation_types.map((type) => {
                          const isSelected = selectedType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => {
                                setSelectedType(type);
                                setTypeOpen(false);
                              }}
                              className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-[#F3F6EC] text-[#5B7523] font-bold"
                                  : "text-slate-700 hover:bg-[#FAFBF7]"
                              }`}
                            >
                              <span>{type}</span>
                              {isSelected && <Check className="h-3.5 w-3.5 text-[#5B7523]" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                </div>

              </div>

              {/* Message */}
              <div>

                <label htmlFor="appointment-message" className={labelClass}>
                  <MessageSquare className={iconClass} />
                  <span>Message (Optional)</span>
                </label>

                <textarea
                  id="appointment-message"
                  name="message"
                  rows={2}
                  placeholder="Tell us about your concern..."
                  className="block min-h-[100px] w-full resize-y rounded-[10px] border border-[#C5C7BF] bg-[#FCFCFC] px-4 py-3 text-[14px] text-[#252525] outline-none transition-all duration-300 placeholder:text-[#626262] focus:border-[#63851C] focus:ring-2 focus:ring-[#63851C]/10"
                />

              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-4 sm:pt-5">

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.025 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative inline-flex min-h-[60px] w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-b from-[#638A0A] to-[#3B5E00] px-6 py-3.5 text-[18px] font-bold text-white shadow-[0_5px_12px_rgba(64,95,0,0.12)] transition-shadow duration-300 hover:shadow-[0_8px_20px_rgba(64,95,0,0.25)] sm:w-auto sm:min-w-[370px] sm:text-[22px]"
                >

                  {/* Button Shine Animation */}
                  <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-700 group-hover:left-[150%]" />

                  <CalendarDays
                    className="relative h-8 w-8 shrink-0"
                    strokeWidth={1.8}
                  />

                  <span className="relative">
                    {data.button_text}
                  </span>

                </motion.button>

              </div>

            </form>

          )}

        </motion.div>

      </div>
    </section>
  );
}
