import React from "react";
import { notFound } from "next/navigation";
import Header from "../../../components/sections/Header";
import Breadcrumb from "../../../components/sections/Breadcrumb";
import TeamDetail from "../../../components/sections/TeamDetail";
import Footer from "../../../components/sections/Footer";
import BackToTop from "../../../components/ui/BackToTop";
import { common, sections } from "../../../components/types";

export function generateStaticParams() {
  return sections.team.members.map((m) => ({ slug: m.slug }));
}

export default async function TeamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = sections.team.members.find((m) => m.slug === slug);

  if (!member) notFound();

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Our Teams"
          current={member.name}
          parent={{ label: "Our Team", href: "/team" }}
        />
        <TeamDetail member={member} allMembers={sections.team.members} />
      </main>
      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
