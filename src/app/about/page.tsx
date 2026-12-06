import type { Metadata } from "next";
import { data } from "@/lib/data";
import { Icon, type IconName } from "@/components/icons";
import { AppointmentCTA, Documents, Eyebrow, PageHero, SampleImage } from "@/components/ui";

export const metadata: Metadata = { title: "About us" };
export default function AboutPage() {
  return (
    <>
      <PageHero {...data.content.about} />
      <div className="container">
        <section className="section department-detail">
          <div>
            <Eyebrow>{data.content.about.introEyebrow}</Eyebrow>
            <h2>
              {data.content.about.introTitle}
              <br />
              {data.content.about.introTitleLine}
            </h2>
            {data.content.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="intro-signoff">
              <Icon name="pulse" size={28} />
              <span>{data.hospital.tagline}</span>
            </div>
          </div>
          <SampleImage alt="Zeba Saifi Hospital building" />
        </section>
        <section className="about-values">
          <Eyebrow>{data.content.about.valuesEyebrow}</Eyebrow>
          <h2>{data.content.about.valuesTitle}</h2>
          <div className="values-grid">
            {data.values.map((value) => (
              <article key={value.title}>
                <span className="value-icon">
                  <Icon name={value.icon as IconName} size={28} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </section>
        <Documents documents={data.documents} />
        <section className="visit-panel">
          <div>
            <Eyebrow>COME SAY HELLO</Eyebrow>
            <h2>Plan a comfortable visit.</h2>
          </div>
          <div>
            <p>
              <Icon name="location" size={22} />
              {data.hospital.address}
            </p>
            <p>
              <Icon name="clock" size={22} />
              {data.hospital.hours}
            </p>
          </div>
        </section>
        <AppointmentCTA />
        <div className="section-spacer" />
      </div>
    </>
  );
}
