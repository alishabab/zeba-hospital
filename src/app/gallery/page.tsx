import { data } from "@/lib/data";
import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { AppointmentCTA, PageHero } from "@/components/ui";
export const metadata: Metadata = { title: "Gallery" };
export default function GalleryPage() {
  return (
    <>
      <PageHero {...data.content.gallery} />
      <div className="container">
        <Gallery />
        <AppointmentCTA />
        <div className="section-spacer" />
      </div>
    </>
  );
}
