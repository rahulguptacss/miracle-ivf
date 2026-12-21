import React from "react";
import { notFound } from "next/navigation";
import Header from "../../../components/sections/Header";
import Breadcrumb from "../../../components/sections/Breadcrumb";
import BlogDetail from "../../../components/sections/BlogDetail";
import Footer from "../../../components/sections/Footer";
import BackToTop from "../../../components/ui/BackToTop";
import { common, sections } from "../../../components/types";

export function generateStaticParams() {
  return [sections.blog.featured, ...sections.blog.posts].map((p) => ({
    slug: p.slug,
  }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allPosts = [sections.blog.featured, ...sections.blog.posts];
  const post = allPosts.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Blog Details"
          current="Blog Details"
          parent={{ label: "Blog", href: "/blog" }}
        />
        <BlogDetail post={post} />
      </main>
      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
