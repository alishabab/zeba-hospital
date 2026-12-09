import Link from "next/link";
import { data, assetPath, type Department, type Doctor, type HospitalDocument } from "@/lib/data";
import { Icon, type IconName } from "./icons";

export function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <span />
      {children}
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <Icon name="next" size={13} />
          <span>{eyebrow}</span>
        </div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p className="page-description">{description}</p>
        {children}
        <div className="page-hero-symbol" aria-hidden="true">
          <Icon name="plus" size={180} />
        </div>
      </div>
    </section>
  );
}

export function SampleImage({
  alt,
  className = "",
  src = data.media.image,
  sample = data.media.sample,
}: {
  alt: string;
  className?: string;
  src?: string;
  sample?: boolean;
}) {
  return (
    <div className={`sample-image ${sample ? "is-sample" : "is-photo"} ${className}`}>
      <img
        src={assetPath(src)}
        alt={sample ? `${alt} — sample image placeholder` : alt}
        loading="lazy"
      />
      {sample && <span className="image-label">Sample image</span>}
    </div>
  );
}

export function DepartmentCard({ department, index }: { department: Department; index: number }) {
  return (
    <Link
      href={`/departments/${department.slug}/`}
      className={`department-card ${department.color}`}
    >
      <div className="department-card-top">
        <span className="icon-box">
          <Icon name={department.icon as IconName} size={30} />
        </span>
        <span className="card-number">0{index + 1}</span>
      </div>
      <div>
        <span className="small-label">{department.eyebrow}</span>
        <h3>{department.name}</h3>
        <p>{department.description}</p>
      </div>
      <div className="department-card-bottom">
        <span>Explore department</span>
        <span className="round-arrow">
          <Icon name="diagonal" size={20} />
        </span>
      </div>
    </Link>
  );
}

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="doctor-card">
      <div
        className={`doctor-photo ${doctor.color ?? "blue"} ${doctor.sample ? "is-sample" : "is-photo"}`}
      >
        <img
          src={assetPath(doctor.image)}
          alt={doctor.sample ? `Placeholder for ${doctor.name}; sample profile` : doctor.name}
          loading="lazy"
        />
        {doctor.specialty && <span className="doctor-specialty">{doctor.specialty}</span>}
        {doctor.sample && <span className="sample-profile">Sample profile</span>}
      </div>
      <div className="doctor-card-body">
        <div className="doctor-name-row">
          <h3>{doctor.name}</h3>
          <span className="doctor-cross">
            <Icon name="plus" size={17} />
          </span>
        </div>
        <p className="doctor-qualification">
          {doctor.qualification}
          {doctor.experience && (
            <>
              <span>·</span>
              {doctor.experience} of experience
            </>
          )}
        </p>
        {!!doctor.languages?.length && (
          <p className="doctor-languages">
            <Icon name="language" size={15} />
            {doctor.languages.join(", ")}
          </p>
        )}
        {(doctor.days || doctor.time) && (
          <div className="doctor-availability">
            <Icon name="calendar" size={15} />
            <span>
              {doctor.days}
              {doctor.time && <small>{doctor.time}</small>}
            </span>
          </div>
        )}
        <Link className="doctor-book" href={`/appointment/?doctor=${doctor.id}`}>
          Request an appointment
          <Icon name="diagonal" size={18} />
        </Link>
      </div>
    </article>
  );
}

export function Documents({
  documents,
  description = data.content.documents.description,
}: {
  documents: HospitalDocument[];
  description?: string;
}) {
  return (
    <section className="section documents-section" id="documents">
      <div className="section-heading">
        <div>
          <Eyebrow>{data.content.documents.eyebrow}</Eyebrow>
          <h2>{data.content.documents.title}</h2>
        </div>
        <p>{description}</p>
      </div>
      <div className="document-grid">
        {documents.map((document) => (
          <article className="document-card" key={document.id}>
            <span className="document-icon">
              <Icon name="document" size={25} />
            </span>
            <span className="small-label">{document.type}</span>
            <h3>{document.title}</h3>
            {document.url ? (
              <a
                className="text-link"
                href={assetPath(document.url)}
                target="_blank"
                rel="noopener noreferrer"
              >
                View document
                <Icon name="external" size={17} />
              </a>
            ) : (
              <span className="document-status">
                <span />
                {document.status}
              </span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function AppointmentCTA() {
  return (
    <section className="appointment-cta">
      <div className="cta-decoration" aria-hidden="true">
        <Icon name="heart" size={250} />
      </div>
      <div>
        <Eyebrow light>{data.content.cta.eyebrow}</Eyebrow>
        <h2>
          {data.content.cta.title}
          <br />
          {data.content.cta.titleLine}
        </h2>
        <p>{data.content.cta.description}</p>
      </div>
      <Link href="/appointment/" className="button button-white">
        Book an appointment
        <Icon name="diagonal" size={19} />
      </Link>
    </section>
  );
}

export function FAQ() {
  return (
    <section className="section faq-section">
      <div>
        <Eyebrow>{data.content.faq.eyebrow}</Eyebrow>
        <h2>
          {data.content.faq.title}
          <br />
          {data.content.faq.titleLine}
        </h2>
        <p>{data.content.faq.description}</p>
        <Link href="/appointment/" className="text-link">
          Let us help you plan a visit
          <Icon name="arrow" size={17} />
        </Link>
      </div>
      <div className="faq-list">
        {data.faqs.map((faq, index) => (
          <details key={faq.question}>
            <summary>
              <span className="faq-number">0{index + 1}</span>
              {faq.question}
              <Icon name="plus" size={18} />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
