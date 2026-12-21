"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Compass, Home } from "lucide-react";
import Header from "../components/sections/Header";
import Footer from "../components/sections/Footer";
import { common } from "../components/types";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1 flex items-center justify-center bg-[#FAFBF7] py-16 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-xl w-full text-center bg-white rounded-3xl border border-[#E4ECD8] p-8 sm:p-12 shadow-sm"
        >
          <div className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-[#EEF5DF] text-[#5B7523] flex items-center justify-center">
            <Compass className="w-8 h-8" />
          </div>

          <p className="text-xs font-extrabold uppercase tracking-widest text-[#84B33E] mb-2">
            Error 404
          </p>

          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#3E4732] tracking-tight mb-3">
            Page Not Found
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-8">
            Sorry, the page you&apos;re looking for doesn&apos;t exist or may
            have been moved. Let&apos;s guide you back to Miracle IVF.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#5B7523] hover:bg-[#495f1b] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>

            <Link
              href="/book-an-appointment"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#A4C373] bg-white hover:bg-[#F4F6EE] px-6 py-3 text-xs sm:text-sm font-semibold text-[#3E4732] transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book an Appointment</span>
            </Link>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#5B7523] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Need help? Contact our clinic</span>
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
