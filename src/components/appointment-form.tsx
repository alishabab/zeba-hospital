"use client";

import { useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { data } from "@/lib/data";
import { Icon } from "./icons";

function localDate() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function subscribeToDate(callback: () => void) {
  window.addEventListener("focus", callback);
  return () => window.removeEventListener("focus", callback);
}
function serverDate() {
  return "";
}

export function AppointmentForm() {
  const params = useSearchParams();
  const preferredDoctor = params.get("doctor") || "";
  const [chosenDoctor, setDoctor] = useState<string | null>(null);
  const doctor =
    chosenDoctor ??
    (data.doctors.some((item) => item.id === preferredDoctor) ? preferredDoctor : "");
  const [request, setRequest] = useState<{
    name: string;
    phone: string;
    date: string;
    doctor: string;
    preference: string;
  } | null>(null);
  const [draft, setDraft] = useState({ name: "", phone: "", date: "", preference: "Morning" });
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [dateError, setDateError] = useState("");
  const today = useSyncExternalStore(subscribeToDate, localDate, serverDate);
  const requestText = request
    ? `Appointment request — ${data.hospital.name}\nName: ${request.name}\nPhone: ${request.phone}\nPreferred doctor: ${request.doctor}\nPreferred date: ${request.date}\nPreferred time: ${request.preference}\nPlease contact me to confirm availability.`
    : "";
  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(requestText);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <div className="appointment-layout">
      <div className="appointment-form-card">
        {request ? (
          <div className="appointment-summary">
            <span className="summary-icon">
              <Icon name="check" size={30} />
            </span>
            <span className="eyebrow">READY FOR THE NEXT STEP</span>
            <h2>Your request is ready.</h2>
            <p className="summary-notice">
              <strong>No appointment has been booked or sent.</strong> Share these details with the
              hospital to confirm your appointment.
              {data.doctors.some((item) => item.sample) &&
                " Sample doctors must be verified with the hospital."}
            </p>
            <pre className="request-text">{requestText}</pre>
            <div className="summary-actions">
              <button className="button button-blue" onClick={copyRequest}>
                <Icon name={copied ? "check" : "copy"} size={17} />
                {copied ? "Request copied" : "Copy request"}
              </button>
              {data.hospital.email && (
                <a
                  className="button button-outline"
                  href={`mailto:${data.hospital.email}?subject=${encodeURIComponent("Appointment request")}&body=${encodeURIComponent(requestText)}`}
                >
                  Send by email
                  <Icon name="diagonal" size={17} />
                </a>
              )}
              <button
                className="text-link"
                onClick={() => {
                  setRequest(null);
                  setCopied(false);
                  setCopyError(false);
                }}
              >
                Edit details
                <Icon name="arrow" size={17} />
              </button>
            </div>
            <p role="status" className="quiet-note">
              {copyError
                ? "Clipboard access is unavailable. Select and copy your request text above."
                : copied
                  ? "Copied. You can now share the request with the hospital."
                  : "Your details stay in this browser tab and are not saved by this website."}
            </p>
          </div>
        ) : (
          <>
            <div className="form-heading">
              <span className="icon-box">
                <Icon name="calendar" size={25} />
              </span>
              <div>
                <h2>Let’s plan your visit.</h2>
                <p>A few details to help you take the next step.</p>
              </div>
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const form = new FormData(event.currentTarget);
                const date = String(form.get("date"));
                if (date < localDate()) {
                  setDateError("Please choose today or a future date.");
                  return;
                }
                setDateError("");
                setDraft({
                  name: String(form.get("name")).trim(),
                  phone: String(form.get("phone")).trim(),
                  date,
                  preference: String(form.get("preference")),
                });
                setRequest({
                  name: String(form.get("name")).trim(),
                  phone: String(form.get("phone")).trim(),
                  date,
                  doctor:
                    data.doctors.find((item) => item.id === doctor)?.name ??
                    "Please help me choose",
                  preference: String(form.get("preference")),
                });
              }}
            >
              <div className="form-grid">
                <label>
                  Full name <span>*</span>
                  <input
                    name="name"
                    defaultValue={draft.name}
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    maxLength={100}
                    pattern=".*\S.*"
                  />
                </label>
                <label>
                  Phone number <span>*</span>
                  <input
                    name="phone"
                    defaultValue={draft.phone}
                    required
                    type="tel"
                    autoComplete="tel"
                    placeholder="Your contact number"
                    pattern={String.raw`[+0-9 \(\)\-]{7,20}`}
                    title="Enter 7–20 characters using numbers, spaces, brackets, + or -."
                    maxLength={20}
                  />
                </label>
                <label className="full-width">
                  Preferred doctor
                  <select
                    name="doctor"
                    value={doctor}
                    onChange={(event) => setDoctor(event.target.value)}
                  >
                    <option value="">Help me choose a doctor</option>
                    {data.doctors.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                        {item.specialty ? ` — ${item.specialty}` : ""}
                        {item.sample ? " (sample)" : ""}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Preferred date <span>*</span>
                  <input
                    name="date"
                    defaultValue={draft.date}
                    type="date"
                    required
                    min={today || undefined}
                    aria-describedby={dateError ? "date-error" : undefined}
                  />
                </label>
                <label>
                  Preferred time
                  <select name="preference" defaultValue={draft.preference}>
                    <option>Morning</option>
                    <option>Afternoon</option>
                    <option>Evening</option>
                    <option>No preference</option>
                  </select>
                </label>
              </div>
              {dateError && (
                <p id="date-error" role="alert">
                  {dateError}
                </p>
              )}
              <p className="form-privacy">
                <Icon name="shield" size={17} />
                Your details stay in your browser. This form prepares a request; it does not send
                it.
              </p>
              <button className="button button-blue form-submit" type="submit">
                Review appointment request
                <Icon name="diagonal" size={19} />
              </button>
              <p className="form-required">
                * Required fields. The hospital will need to confirm availability.
              </p>
            </form>
          </>
        )}
      </div>
      <aside className="appointment-sidebar">
        <span className="small-label">A LITTLE HELP FOR YOUR VISIT</span>
        <h2>
          We’re here
          <br />
          to make it easier.
        </h2>
        <div className="appointment-step">
          <span>01</span>
          <div>
            <h3>Choose your preferences</h3>
            <p>Tell us who you’d like to see and when works for you.</p>
          </div>
        </div>
        <div className="appointment-step">
          <span>02</span>
          <div>
            <h3>Prepare your request</h3>
            <p>Review your details and copy your appointment request.</p>
          </div>
        </div>
        <div className="appointment-step">
          <span>03</span>
          <div>
            <h3>Confirm with the hospital</h3>
            <p>
              Contact the hospital directly. Your appointment is confirmed only after their
              response.
            </p>
          </div>
        </div>
        {data.hospital.bookingUrl && (
          <a
            className="button button-blue"
            href={data.hospital.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open hospital booking
            <Icon name="external" size={17} />
          </a>
        )}
        {data.hospital.phone && (
          <a className="text-link" href={`tel:${data.hospital.phone}`}>
            <Icon name="phone" size={17} />
            {data.hospital.phone}
          </a>
        )}
        <div className="sidebar-note">
          <Icon name="document" size={21} />
          <p>Bring your previous reports, prescriptions and a photo ID to your visit.</p>
        </div>
        <Link href="/doctors/" className="text-link">
          Get to know our doctors
          <Icon name="arrow" size={17} />
        </Link>
      </aside>
    </div>
  );
}
