import React from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Gallery from "../../components/sections/Gallery";
import Footer from "../../components/sections/Footer";
import BackToTop from "../../components/ui/BackToTop";
import { common, pages, sections } from "../../components/types";

export const metadata = { title: pages.gallery.metadata.title };

export default function GalleryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Our Gallery" current="Our Gallery" />
        <Gallery data={sections.gallery} />
      </main>
      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
