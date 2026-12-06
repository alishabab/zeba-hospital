import { data } from "@/lib/data";
import type { Metadata } from "next";
import { DoctorDirectory } from "@/components/doctor-directory";
import { AppointmentCTA, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Find a doctor" };
export default function DoctorsPage() {
  return (
    <>
      <PageHero {...data.content.doctors} />
      <div className="container">
        <DoctorDirectory />
        <AppointmentCTA />
        <div className="section-spacer" />
      </div>
    </>
  );
}
