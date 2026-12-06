import { data } from "@/lib/data";
import type { Metadata } from "next";
import { Suspense } from "react";
import { AppointmentForm } from "@/components/appointment-form";
import { FAQ, PageHero } from "@/components/ui";
export const metadata: Metadata = { title: "Book an appointment" };
export default function AppointmentPage() {
  return (
    <>
      <PageHero {...data.content.appointment} />
      <div className="container">
        <section className="section">
          <Suspense fallback={<p role="status">Preparing your appointment form…</p>}>
            <AppointmentForm />
          </Suspense>
        </section>
        <FAQ />
      </div>
    </>
  );
}
