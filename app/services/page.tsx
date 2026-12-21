import React from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Services from "../../components/sections/Services";
import Footer from "../../components/sections/Footer";
import BackToTop from "../../components/ui/BackToTop";
import { common, sections } from "../../components/types";

export const metadata = { title: "Our Services | Miracle IVF" };

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Comprehensive IVF Services"
          subtitle={sections.services.description}
          current="Our Services"
        />
        <Services data={sections.services} showButton={false} />
      </main>
      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
