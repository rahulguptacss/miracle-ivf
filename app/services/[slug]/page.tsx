import React from "react";
import { notFound } from "next/navigation";
import Header from "../../../components/sections/Header";
import Breadcrumb from "../../../components/sections/Breadcrumb";
import ServiceDetail from "../../../components/sections/ServiceDetail";
import Footer from "../../../components/sections/Footer";
import BackToTop from "../../../components/ui/BackToTop";
import { common, sections } from "../../../components/types";

export function generateStaticParams() {
  return sections.services.items.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = sections.services.items.find((s) => s.slug === slug);

  if (!service) notFound();

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Treatment Details"
          current={service.title}
          parent={{ label: "Our Services", href: "/services" }}
        />
        <ServiceDetail
          service={service}
          allServices={sections.services.items}
        />
      </main>
      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
