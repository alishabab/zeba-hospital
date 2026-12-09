import { pageMetadata } from "@/lib/seo";
import { data } from "@/lib/data";
import { DoctorDirectory } from "@/components/doctor-directory";
import { AppointmentCTA, PageHero } from "@/components/ui";

export const metadata = pageMetadata("doctors");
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
