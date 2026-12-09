import Link from "next/link";
import { data } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Icon, type IconName } from "@/components/icons";
import {
  AppointmentCTA,
  DepartmentCard,
  DoctorCard,
  Eyebrow,
  FAQ,
  SampleImage,
} from "@/components/ui";

export const metadata = pageMetadata("home");

export default function Home() {
  const content = data.content.home;
  return (
    <>
      <section className="home-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <Eyebrow>{content.eyebrow}</Eyebrow>
            <h1>
              {content.title}
              <br />
              {content.titleLine}{" "}
              <span>
                {content.titleAccent}
                <svg viewBox="0 0 260 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 13Q120 -4 254 9M25 18Q135 4 240 14" />
                </svg>
              </span>
            </h1>
            <p>{data.hospital.description}</p>
            <div className="hero-buttons">
              <Link href="/appointment/" className="button button-blue">
                Book an appointment
                <Icon name="diagonal" size={18} />
              </Link>
              <Link href="/doctors/" className="button button-outline">
                Find a doctor
                <Icon name="search" size={18} />
              </Link>
            </div>
            <div className="hero-note">
              <span className="hero-note-icon">
                <Icon name="heart" size={19} />
              </span>
              <span>
                More than healthcare.
                <br />
                <strong>People who care about you.</strong>
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-frame">
              <div className="hero-image-topline">
                <span>
                  <span className="status-dot" />
                  WITH YOU, EVERY STEP
                </span>
                <Icon name="plus" size={24} />
              </div>
              <SampleImage alt={data.hospital.name} className="hero-sample" />
              <div className="hero-image-caption">
                <span>
                  Your care.
                  <br />
                  <strong>Our calling.</strong>
                </span>
                <span className="hero-caption-icon">
                  <Icon name="heart" size={39} />
                </span>
              </div>
            </div>
            <div className="hero-float">
              <span>
                <Icon name="shield" size={25} />
              </span>
              <div>
                In caring hands<small>Comfort. Confidence. Care.</small>
              </div>
              <Icon name="check" size={17} />
            </div>
            <span className="hero-sparkle" aria-hidden="true">
              ✳
            </span>
          </div>
        </div>
        <div className="container hero-bottom">
          <span>A healthier tomorrow starts here.</span>
          <a href="#care" aria-label="Discover our care">
            <span>GET TO KNOW US</span>
            <Icon name="down" size={15} />
          </a>
        </div>
      </section>
      <div className="care-strip">
        <div className="container care-strip-inner">
          <span>
            <Icon name="heart" size={21} />
            Compassionate care
          </span>
          <span>
            <Icon name="stethoscope" size={21} />A personal approach
          </span>
          <span>
            <Icon name="shield" size={21} />
            Transparent information
          </span>
          <span>
            <Icon name="users" size={21} />
            Here for your family
          </span>
        </div>
      </div>
      <div className="container">
        <section className="section intro-section" id="care">
          <div className="intro-heading">
            <Eyebrow>{content.introEyebrow}</Eyebrow>
            <h2>
              {content.introTitle}
              <br />
              {content.introTitleLine}
            </h2>
            <Link href="/about/" className="text-link">
              Get to know our hospital
              <Icon name="diagonal" size={19} />
            </Link>
          </div>
          <div className="intro-right">
            <p className="intro-lead">{content.introLead}</p>
            <p>{content.introDescription}</p>
            <div className="intro-signoff">
              <Icon name="pulse" size={28} />
              <span>{content.introSignoff}</span>
            </div>
          </div>
        </section>
      </div>
      <section className="departments-home section">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>{content.departmentsEyebrow}</Eyebrow>
              <h2>{content.departmentsTitle}</h2>
            </div>
            <Link href="/departments/" className="text-link">
              All departments
              <Icon name="diagonal" size={18} />
            </Link>
          </div>
          <div className="department-grid">
            {data.departments.map((department, index) => (
              <DepartmentCard key={department.slug} department={department} index={index} />
            ))}
          </div>
          <p className="department-footnote">
            <Icon name="sparkles" size={16} />
            {content.departmentsNote}
          </p>
        </div>
      </section>
      <div className="container">
        <section className="section">
          <div className="section-heading">
            <div>
              <Eyebrow>{content.doctorsEyebrow}</Eyebrow>
              <h2>
                {content.doctorsTitle}
                <br />
                {content.doctorsTitleLine}
              </h2>
            </div>
            <div className="section-heading-side">
              <p>{content.doctorsDescription}</p>
              <Link href="/doctors/" className="text-link">
                Find your doctor
                <Icon name="diagonal" size={18} />
              </Link>
            </div>
          </div>
          <div className="doctor-grid doctor-grid-featured">
            {data.doctors
              .filter((doctor) => doctor.featured)
              .map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
          </div>
          {data.doctors.some((doctor) => doctor.sample) && (
            <p className="quiet-note">
              Sample doctor profiles shown for preview. Actual doctors and timings will be updated
              by the hospital.
            </p>
          )}
        </section>
        <section className="values-section">
          <div className="values-heading">
            <Eyebrow>{content.valuesEyebrow}</Eyebrow>
            <h2>
              {content.valuesTitle}
              <br />
              {content.valuesTitleLine}
            </h2>
          </div>
          <div className="values-grid">
            {data.values.map((value) => (
              <article key={value.title}>
                <span className="value-icon">
                  <Icon name={value.icon as IconName} size={27} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="section">
          <div className="section-heading">
            <div>
              <Eyebrow>{content.galleryEyebrow}</Eyebrow>
              <h2>{content.galleryTitle}</h2>
            </div>
            <Link href="/gallery/" className="text-link">
              Explore our gallery
              <Icon name="diagonal" size={18} />
            </Link>
          </div>
          <div className="home-gallery">
            {data.gallery
              .filter((item) => item.featured)
              .map((item, i) => (
                <Link
                  key={item.id}
                  href="/gallery/"
                  className={`home-gallery-card gallery-tone-${i}`}
                >
                  <SampleImage alt={item.title} src={item.thumbnail} sample={item.sample} />
                  <div>
                    <span>{item.description}</span>
                    <h3>{item.title}</h3>
                    <span className="gallery-arrow">
                      <Icon name="diagonal" size={20} />
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </section>
        <AppointmentCTA />
        <FAQ />
      </div>
    </>
  );
}
