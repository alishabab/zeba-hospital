import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { data } from "@/lib/data";
import { Icon } from "@/components/icons";
import { AppointmentCTA, Documents, Eyebrow, PageHero, SampleImage } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return data.departments.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const department = data.departments.find((item) => item.slug === slug);
  if (!department) notFound();
  return buildPageMetadata({
    path: `/departments/${department.slug}/`,
    title: department.seo.title,
    description: department.seo.description,
  });
}

export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const department = data.departments.find((item) => item.slug === slug);
  if (!department) notFound();
  return (
    <>
      <PageHero
        eyebrow={department.name}
        title={department.eyebrow + "."}
        description={department.description}
      >
        <Link className="button button-blue" href="/appointment/">
          Plan your visit
          <Icon name="diagonal" size={18} />
        </Link>
      </PageHero>
      <div className="container">
        <section className="section department-detail">
          <SampleImage
            alt={`${department.name} department`}
            src={department.image}
            sample={department.sample}
          />
          <div>
            <Eyebrow>
              {department.name.toUpperCase()} AT {data.hospital.name.toUpperCase()}
            </Eyebrow>
            <h2>
              Let’s make your
              <br />
              next step easier.
            </h2>
            <p>
              Our team is here to help you navigate your visit and find the information you need.
            </p>
            <ul className="service-list">
              {department.services.map((service) => (
                <li key={service}>
                  <Icon name="check" size={18} />
                  {service}
                </li>
              ))}
            </ul>
            <div className="visit-note">
              <Icon name="document" size={21} />
              <div>
                <h3>Before you visit</h3>
                <p>{department.visitNote}</p>
              </div>
            </div>
          </div>
        </section>
        <Documents documents={department.documents} description={department.documentsDescription} />
        {data.gallery.some((item) => item.department === department.slug) && (
          <Gallery
            department={department.slug}
            title={department.galleryTitle}
            description={department.galleryDescription}
          />
        )}
        <AppointmentCTA />
        <div className="section-spacer" />
      </div>
    </>
  );
}
