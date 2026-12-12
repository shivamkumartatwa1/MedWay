"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { sampleProcedures } from "@/data/sample-content";

const stepTitles = [
  "Treatment and country",
  "Timing",
  "Optional report",
  "Contact preferences",
] as const;

const maximumReportSize = 4 * 1024 * 1024;
const allowedReportTypes = ["application/pdf", "image/jpeg", "image/png"];

type QuoteDetails = {
  treatment: string;
  homeCountry: "US" | "UK" | "Other";
  otherHomeCountry: string;
  patientAge: string;
  preferredTimeline: string;
  email: string;
  whatsapp: string;
  timezone: string;
};

export function QuoteForm() {
  const [step, setStep] = useState(1);
  const [details, setDetails] = useState<QuoteDetails>({
    treatment: "",
    homeCountry: "US",
    otherHomeCountry: "",
    patientAge: "",
    preferredTimeline: "",
    email: "",
    whatsapp: "",
    timezone: "",
  });
  const [report, setReport] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function updateDetails(field: keyof QuoteDetails, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
  }

  function continueToNextStep() {
    if (!formRef.current?.reportValidity()) {
      return;
    }
    if (step === 3 && !consent) {
      setMessage("Please consent to the handling of your request details.");
      return;
    }
    setMessage("");
    setStep((current) => Math.min(current + 1, stepTitles.length));
  }

  function returnToPreviousStep() {
    setMessage("");
    setStep((current) => Math.max(current - 1, 1));
  }

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formRef.current?.reportValidity()) {
      return;
    }

    if (!consent) {
      setMessage("Please consent to the handling of your request details.");
      setStep(3);
      return;
    }

    if (report) {
      if (report.size > maximumReportSize) {
        setMessage("The report must be 4 MB or smaller.");
        setStep(3);
        return;
      }
      if (!allowedReportTypes.includes(report.type)) {
        setMessage("Upload a PDF, JPG, or PNG report.");
        setStep(3);
        return;
      }
    }

    const body = new FormData();
    body.set("treatment", details.treatment);
    body.set(
      "homeCountry",
      details.homeCountry === "Other"
        ? details.otherHomeCountry.trim()
        : details.homeCountry,
    );
    body.set("patientAge", details.patientAge);
    body.set("preferredTimeline", details.preferredTimeline);
    body.set("email", details.email);
    body.set("whatsapp", details.whatsapp);
    body.set("timezone", details.timezone);
    body.set("consent", String(consent));
    body.set("website", website);
    if (report) {
      body.set("report", report);
    }

    setSubmitting(true);
    setMessage("");
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        body,
      });
      const result: unknown = await response.json();
      const responseMessage =
        typeof result === "object" && result !== null && "message" in result
          ? result.message
          : null;
      const responseError =
        typeof result === "object" && result !== null && "error" in result
          ? result.error
          : null;

      if (!response.ok) {
        setMessage(
          typeof responseError === "string"
            ? responseError
            : "Your request could not be submitted. Please try again.",
        );
        return;
      }

      setMessage(
        typeof responseMessage === "string"
          ? responseMessage
          : "Your request has been received.",
      );
      setStep(5);
    } catch {
      setMessage(
        "We could not reach the server. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (step === 5) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-teal-200 bg-teal-50 p-6 sm:p-8"
      >
        <h2 className="text-2xl font-semibold text-navy">Request received</h2>
        <p className="mt-3 leading-7 text-slate-700">
          {message} Your report, if uploaded, is stored in private storage for
          authorized administrator access only.
        </p>
        <p className="mt-3 text-sm text-slate-600">
          A qualified doctor is responsible for all clinical decisions.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={submitRequest}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
    >
      <ol
        aria-label="Quote request progress"
        className="grid grid-cols-4 gap-2"
      >
        {stepTitles.map((title, index) => {
          const number = index + 1;
          return (
            <li
              key={title}
              aria-current={step === number ? "step" : undefined}
              className={`border-t-2 pt-2 text-xs sm:text-sm ${
                step === number
                  ? "border-teal font-semibold text-navy"
                  : "border-slate-200 text-slate-500"
              }`}
            >
              <span className="sr-only">Step {number}: </span>
              <span className="hidden sm:inline">{title}</span>
              <span className="sm:hidden">{number} / 4</span>
            </li>
          );
        })}
      </ol>

      <label
        htmlFor="website"
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10000px] h-px w-px overflow-hidden"
      >
        Leave this field blank
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </label>

      <div className="mt-8 min-h-64">
        {step === 1 && (
          <section aria-labelledby="quote-step-1">
            <h2 id="quote-step-1" className="text-2xl font-semibold text-navy">
              What treatment are you exploring?
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-navy">
                Treatment
                <select
                  required
                  value={details.treatment}
                  onChange={(event) =>
                    updateDetails("treatment", event.target.value)
                  }
                  className="min-h-12 rounded-lg border border-slate-300 bg-white px-3"
                >
                  <option value="">Select a treatment</option>
                  {sampleProcedures.map((procedure) => (
                    <option key={procedure.id} value={procedure.id}>
                      {procedure.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-medium text-navy">
                Home country
                <select
                  required
                  value={details.homeCountry}
                  onChange={(event) =>
                    updateDetails(
                      "homeCountry",
                      event.target.value,
                    )
                  }
                  className="min-h-12 rounded-lg border border-slate-300 bg-white px-3"
                >
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="Other">Other country</option>
                </select>
              </label>
              {details.homeCountry === "Other" && (
                <label className="grid gap-2 text-sm font-medium text-navy sm:col-span-2">
                  Country
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={details.otherHomeCountry}
                    onChange={(event) =>
                      updateDetails("otherHomeCountry", event.target.value)
                    }
                    className="min-h-12 rounded-lg border border-slate-300 px-3"
                  />
                </label>
              )}
            </div>
          </section>
        )}

        {step === 2 && (
          <section aria-labelledby="quote-step-2">
            <h2 id="quote-step-2" className="text-2xl font-semibold text-navy">
              Help us understand your timing.
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-navy">
                Patient age
                <input
                  type="number"
                  required
                  min={18}
                  max={120}
                  value={details.patientAge}
                  onChange={(event) =>
                    updateDetails("patientAge", event.target.value)
                  }
                  className="min-h-12 rounded-lg border border-slate-300 px-3"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-navy">
                Preferred timeline
                <select
                  required
                  value={details.preferredTimeline}
                  onChange={(event) =>
                    updateDetails("preferredTimeline", event.target.value)
                  }
                  className="min-h-12 rounded-lg border border-slate-300 bg-white px-3"
                >
                  <option value="">Choose a timeline</option>
                  <option>As soon as practical</option>
                  <option>Within 1–3 months</option>
                  <option>Within 3–6 months</option>
                  <option>Exploring options</option>
                </select>
              </label>
            </div>
          </section>
        )}

        {step === 3 && (
          <section aria-labelledby="quote-step-3">
            <h2 id="quote-step-3" className="text-2xl font-semibold text-navy">
              Add a report if you choose.
            </h2>
            <p className="mt-2 leading-7 text-slate-600">
              Upload is optional. Only PDF, JPG, or PNG files up to 4 MB are
              accepted.
            </p>
            <label className="mt-5 grid gap-2 text-sm font-medium text-navy">
              Medical report or X-ray
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                onChange={(event) => {
                  setReport(event.target.files?.[0] ?? null);
                  setMessage("");
                }}
                className="min-h-12 rounded-lg border border-slate-300 p-2 text-sm file:mr-3 file:min-h-8 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:font-medium"
              />
            </label>
            {report && (
              <p className="mt-2 flex items-center gap-3 text-sm text-slate-600">
                <span className="break-all">{report.name}</span>
                <button
                  type="button"
                  onClick={() => {
                    setReport(null);
                    if (fileInputRef.current) {
                      fileInputRef.current.value = "";
                    }
                  }}
                  className="font-semibold text-teal underline"
                >
                  Remove
                </button>
              </p>
            )}
            <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-slate-700">
              <input
                type="checkbox"
                required
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                className="mt-1 size-5 shrink-0 accent-teal"
              />
              <span>
                I consent to MedWay processing the information I submit,
                including any optional report, to coordinate my request. I have
                read the{" "}
                <Link
                  href="/about#privacy"
                  target="_blank"
                  className="font-semibold text-teal underline"
                >
                  privacy notice
                </Link>
                .
              </span>
            </label>
          </section>
        )}

        {step === 4 && (
          <section aria-labelledby="quote-step-4">
            <h2 id="quote-step-4" className="text-2xl font-semibold text-navy">
              How can we reach you?
            </h2>
            <div className="mt-6 grid gap-5">
              <label className="grid gap-2 text-sm font-medium text-navy">
                Email address
                <input
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={details.email}
                  onChange={(event) => updateDetails("email", event.target.value)}
                  className="min-h-12 rounded-lg border border-slate-300 px-3"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-navy">
                WhatsApp number (include country code)
                <input
                  type="tel"
                  autoComplete="tel"
                  required
                  minLength={7}
                  maxLength={32}
                  value={details.whatsapp}
                  onChange={(event) =>
                    updateDetails("whatsapp", event.target.value)
                  }
                  className="min-h-12 rounded-lg border border-slate-300 px-3"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-navy">
                Preferred time zone
                <span className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    required
                    maxLength={80}
                    placeholder="e.g. America/New_York"
                    value={details.timezone}
                    onChange={(event) =>
                      updateDetails("timezone", event.target.value)
                    }
                    className="min-h-12 min-w-0 flex-1 rounded-lg border border-slate-300 px-3"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateDetails(
                        "timezone",
                        Intl.DateTimeFormat().resolvedOptions().timeZone,
                      )
                    }
                    className="min-h-12 rounded-lg border border-slate-300 px-3 text-sm font-semibold text-navy hover:border-teal"
                  >
                    Use my time zone
                  </button>
                </span>
                <span className="font-normal text-slate-500">
                  Use the suggested button or enter an IANA time zone.
                </span>
              </label>
              <p className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                We will use your contact details only to respond to this
                request. Your report, if attached, remains private and is not
                shown to the public.
              </p>
            </div>
          </section>
        )}
      </div>

      {message && (
        <p
          role="status"
          aria-live="polite"
          className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900"
        >
          {message}
        </p>
      )}
      <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-5">
        {step > 1 ? (
          <button
            type="button"
            onClick={returnToPreviousStep}
            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 px-5 font-semibold text-navy hover:border-teal"
          >
            Back
          </button>
        ) : (
          <span />
        )}
        {step < 4 ? (
          <button
            type="button"
            onClick={continueToNextStep}
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-teal px-6 font-semibold text-white hover:bg-teal-dark"
          >
            Continue
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-teal px-6 font-semibold text-white hover:bg-teal-dark disabled:cursor-wait disabled:opacity-60"
          >
            {submitting ? "Sending request…" : "Submit request"}
          </button>
        )}
      </div>
      <p className="mt-5 text-xs leading-5 text-slate-500">
        MedWay does not provide medical advice. All clinical decisions remain
        with qualified doctors.
      </p>
    </form>
  );
}
