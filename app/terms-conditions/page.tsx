import React from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Legal from "../../components/sections/Legal";
import Footer from "../../components/sections/Footer";
import BackToTop from "../../components/ui/BackToTop";
import { common, pages, sections } from "../../components/types";

export const metadata = { title: pages.termsConditions.metadata.title };

export default function TermsConditionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Terms & Conditions"
          subtitle="Terms governing the use of Miracle IVF Fertility Centre services and website."
          current="Terms & Conditions"
        />
        <Legal
          title="Terms & Conditions"
          activeHref="/terms-conditions"
          sections={sections.termsConditions.sections}
        />
      </main>
      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
