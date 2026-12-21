import React from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import WhyChoose from "../../components/sections/WhyChoose";
import Stats from "../../components/sections/Stats";
import Testimonials from "../../components/sections/Testimonials";
import Footer from "../../components/sections/Footer";
import BackToTop from "../../components/ui/BackToTop";
import { common, sections } from "../../components/types";

export const metadata = { title: "Why Choose Us | Miracle IVF" };

export default function WhyChooseUsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Why Choose Miracle IVF"
          subtitle={sections.why_choose.description}
          current="Why Choose Us"
        />
        <WhyChoose data={sections.why_choose} />
        <Stats data={sections.stats} />
        <Testimonials data={sections.testimonials} limit={6} />
      </main>
      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
