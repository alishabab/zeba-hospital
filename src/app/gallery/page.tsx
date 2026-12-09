import { pageMetadata } from "@/lib/seo";
import { data } from "@/lib/data";
import { Gallery } from "@/components/gallery";
import { AppointmentCTA, PageHero } from "@/components/ui";
export const metadata = pageMetadata("gallery");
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
