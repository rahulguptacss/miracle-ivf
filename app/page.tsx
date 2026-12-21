import React from "react";
import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import WhyChoose from "../components/sections/WhyChoose";
import Testimonials from "../components/sections/Testimonials";
import Faq from "../components/sections/Faq";
import Blog from "../components/sections/Blog";
import Footer from "../components/sections/Footer";
import BackToTop from "../components/ui/BackToTop";
import { common, pages, sections } from "../components/types";

export const metadata = {
  title: pages.home.metadata.title,
  description: pages.home.metadata.description,
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />

      <main className="flex-1 w-full">
        <Hero data={sections.hero} />
        <About data={sections.about} />
        <Services data={sections.services} limit={8} />
        <WhyChoose data={sections.why_choose} />
        <Testimonials data={sections.testimonials} limit={6} />
        <Faq data={sections.faq} />
        <Blog data={sections.blog} />
      </main>

      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
