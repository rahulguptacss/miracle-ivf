import React from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Legal from "../../components/sections/Legal";
import Footer from "../../components/sections/Footer";
import BackToTop from "../../components/ui/BackToTop";
import { common, pages, sections } from "../../components/types";

export const metadata = { title: pages.privacyPolicy.metadata.title };

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Privacy Policy"
          subtitle="How Miracle IVF Fertility Centre protects your personal and medical information."
          current="Privacy Policy"
        />
        <Legal
          title="Privacy Policy"
          activeHref="/privacy-policy"
          sections={sections.privacyPolicy.sections}
        />
      </main>
      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
