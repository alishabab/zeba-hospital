"use client";

import { useState } from "react";
import { data, type Doctor } from "@/lib/data";
import { DoctorCard } from "./ui";
import { Icon } from "./icons";

export function DoctorDirectory() {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [language, setLanguage] = useState("");
  const allDoctors: Doctor[] = data.doctors;
  const specialties = [
    ...new Set(allDoctors.flatMap((doctor) => (doctor.specialty ? [doctor.specialty] : []))),
  ];
  const languages = [...new Set(allDoctors.flatMap((doctor) => doctor.languages ?? []))];
  const doctors = allDoctors.filter(
    (doctor) =>
      `${doctor.name} ${doctor.specialty ?? ""} ${doctor.qualification}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()) &&
      (!specialty || doctor.specialty === specialty) &&
      (!language || doctor.languages?.includes(language)),
  );
  const filtered = Boolean(query || specialty || language);
  function reset() {
    setQuery("");
    setSpecialty("");
    setLanguage("");
  }
  return (
    <section className="section doctor-directory">
      <div
        className={`filter-bar ${!specialties.length && !languages.length ? "filter-bar-search-only" : ""}`}
      >
        <label className="search-field">
          <span className="sr-only">Search doctors by name, qualification or specialty</span>
          <Icon name="search" size={21} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, qualification or specialty…"
            type="search"
          />
        </label>
        {specialties.length > 0 && (
          <label className="select-field">
            <span>Specialty</span>
            <select value={specialty} onChange={(event) => setSpecialty(event.target.value)}>
              <option value="">All specialties</option>
              {specialties.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        )}
        {languages.length > 0 && (
          <label className="select-field">
            <span>Language</span>
            <select value={language} onChange={(event) => setLanguage(event.target.value)}>
              <option value="">All languages</option>
              {languages.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        )}
      </div>
      <div className="results-row">
        <p role="status" aria-live="polite">
          Showing <strong>{doctors.length}</strong> {doctors.length === 1 ? "doctor" : "doctors"}
          {specialty ? ` in ${specialty}` : " for your care"}
        </p>
        {filtered && (
          <button className="text-link" onClick={reset}>
            Clear filters
            <Icon name="close" size={15} />
          </button>
        )}
      </div>
      {doctors.length > 0 ? (
        <div className="doctor-grid">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="icon-box">
            <Icon name="search" size={30} />
          </span>
          <h2>No doctors found.</h2>
          <p>Try a different name, specialty or language.</p>
          <button className="button button-blue" onClick={reset}>
            Clear all filters
            <Icon name="arrow" size={18} />
          </button>
        </div>
      )}
      {data.doctors.some((doctor) => doctor.sample) && (
        <div className="sample-notice">
          <Icon name="document" size={19} />
          <p>
            These are sample doctor profiles for the website preview. Qualifications, availability
            and timings need to be updated and verified by the hospital.
          </p>
        </div>
      )}
    </section>
  );
}
