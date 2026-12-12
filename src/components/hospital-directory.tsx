"use client";

import { useMemo, useState } from "react";
import { sampleHospitalProfiles } from "@/data/sample-content";

export function HospitalDirectory() {
  const [city, setCity] = useState("Any city");
  const [specialty, setSpecialty] = useState("All specialties");
  const [accreditation, setAccreditation] = useState("Any status");
  const profiles = useMemo(
    () =>
      sampleHospitalProfiles.filter(
        (profile) =>
          (city === "Any city" || profile.city === city) &&
          (specialty === "All specialties" ||
            profile.specialty === specialty) &&
          (accreditation === "Any status" ||
            profile.accreditation === accreditation),
      ),
    [city, specialty, accreditation],
  );

  return (
    <div>
      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2 lg:grid-cols-3">
        <label className="grid gap-2 text-sm font-medium text-navy">
          City
          <select
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className="min-h-12 rounded-lg border border-slate-300 bg-white px-3"
          >
            <option>Any city</option>
            {Array.from(
              new Set(sampleHospitalProfiles.map((profile) => profile.city)),
            ).map((profileCity) => (
              <option key={profileCity}>{profileCity}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy">
          Specialty
          <select
            value={specialty}
            onChange={(event) => setSpecialty(event.target.value)}
            className="min-h-12 rounded-lg border border-slate-300 bg-white px-3"
          >
            <option>All specialties</option>
            <option>Orthopedics</option>
            <option>Cardiac</option>
            <option>Spine</option>
            <option>Dental</option>
            <option>Oncology</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy">
          Accreditation status
          <select
            value={accreditation}
            onChange={(event) => setAccreditation(event.target.value)}
            className="min-h-12 rounded-lg border border-slate-300 bg-white px-3"
          >
            <option>Any status</option>
            <option>Not verified</option>
          </select>
        </label>
      </div>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {profiles.map((profile) => (
          <li
            key={profile.id}
            className="rounded-2xl border border-slate-200 bg-white p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
              SAMPLE profile
            </p>
            <h2 className="mt-3 text-xl font-semibold text-navy">
              {profile.label}
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-slate-500">City</dt>
                <dd className="font-medium text-slate-800">{profile.city}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Specialty</dt>
                <dd className="font-medium text-slate-800">
                  {profile.specialty}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">JCI / NABH status</dt>
                <dd className="font-medium text-slate-800">
                  {profile.accreditation} — no accreditation claim made
                </dd>
              </div>
            </dl>
          </li>
        ))}
        {profiles.length === 0 && (
          <li className="rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-600 md:col-span-3">
            No SAMPLE profiles match these filters.
          </li>
        )}
      </ul>
    </div>
  );
}
