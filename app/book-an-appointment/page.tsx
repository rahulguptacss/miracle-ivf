import React from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Appointment from "../../components/sections/Appointment";
import Footer from "../../components/sections/Footer";
import BackToTop from "../../components/ui/BackToTop";
import { common, pages, sections } from "../../components/types";

export const metadata = {
  title: pages.bookAnAppointment.metadata.title,
};

export default function BookAppointmentPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#222922] font-sans">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Book An Appointment"
          current="Book An Appointment"
        />
        <Appointment data={sections.appointment} />
      </main>
      <Footer data={common.Footer} />
      <BackToTop />
    </div>
  );
}
