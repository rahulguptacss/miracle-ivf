import React from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Awards from "../../components/sections/Awards";
import Stats from "../../components/sections/Stats";
import Footer from "../../components/sections/Footer";
import BackToTop from "../../components/ui/BackToTop";
import { common, pages, sections } from "../../components/types";

export const metadata = {
  title: pages.awards.metadata.title,
};

export default function AwardsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Awards & Achievements"
          current="Awards & Achievements"
        />
        <Awards data={sections.awards} />
        <Stats data={sections.stats} />
      </main>
      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
