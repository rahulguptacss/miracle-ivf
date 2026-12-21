import React from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Blog from "../../components/sections/Blog";
import Footer from "../../components/sections/Footer";
import BackToTop from "../../components/ui/BackToTop";
import { common, sections } from "../../components/types";

export const metadata = { title: "Blog | Miracle IVF" };

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Our Blog"
          subtitle={sections.blog.subtitle}
          current="Blog"
        />
        <Blog data={sections.blog} showPagination={true} />
      </main>
      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
