import type { Metadata } from "next";
import { data } from "@/lib/data";
import { AppointmentCTA, DepartmentCard, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Our departments" };
export default function DepartmentsPage() {
  return (
    <>
      <PageHero {...data.content.departments} />
      <div className="container">
        <section className="section">
          <div className="department-grid">
            {data.departments.map((department, index) => (
              <DepartmentCard key={department.slug} department={department} index={index} />
            ))}
          </div>
          <p className="quiet-note">
            Contact the hospital to confirm services and department opening hours.
          </p>
        </section>
        <AppointmentCTA />
        <div className="section-spacer" />
      </div>
    </>
  );
}
