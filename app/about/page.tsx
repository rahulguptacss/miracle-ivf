import React from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import About from "../../components/sections/About";
import WhyChoose from "../../components/sections/WhyChoose";
import Stats from "../../components/sections/Stats";
import Team from "../../components/sections/Team";
import Testimonials from "../../components/sections/Testimonials";
import Footer from "../../components/sections/Footer";
import BackToTop from "../../components/ui/BackToTop";
import { common, pages, sections } from "../../components/types";

export const metadata = {
  title: pages.about.metadata.title,
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="About us" current="About Us" />
        <About data={sections.about} showButton={false} />
        <WhyChoose data={sections.why_choose} />
        <Stats data={sections.stats} />
        <Team data={sections.team} limit={4} />
        <Testimonials data={sections.testimonials} limit={6} />
      </main>
      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
