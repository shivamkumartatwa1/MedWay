export const SAMPLE_NOTICE =
  "SAMPLE — illustrative planning data only; replace with owner-verified information before launch.";

export const currencies = ["USD", "GBP", "EUR", "INR"] as const;
export type Currency = (typeof currencies)[number];

export const sampleExchangeRates: Record<Currency, number> = {
  USD: 1,
  GBP: 0.79,
  EUR: 0.92,
  INR: 83,
};

export const sampleProcedures = [
  {
    id: "knee-replacement",
    name: "Knee replacement",
    category: "Orthopedics",
    sampleCosts: {
      US: { home: 35000, indiaSurgery: 8500, travelAndStay: 3500 },
      UK: { home: 18000, indiaSurgery: 8500, travelAndStay: 3500 },
    },
    hospitalStay: "SAMPLE: 5–7 days",
    recoveryDuration: "SAMPLE: 6–12 weeks",
  },
  {
    id: "cardiac-care",
    name: "Cardiac procedure",
    category: "Cardiac",
    sampleCosts: {
      US: { home: 75000, indiaSurgery: 18000, travelAndStay: 4500 },
      UK: { home: 32000, indiaSurgery: 18000, travelAndStay: 4500 },
    },
    hospitalStay: "SAMPLE: confirmed by treating team",
    recoveryDuration: "SAMPLE: confirmed by treating team",
  },
  {
    id: "spine-care",
    name: "Spine procedure",
    category: "Spine",
    sampleCosts: {
      US: { home: 50000, indiaSurgery: 12000, travelAndStay: 4000 },
      UK: { home: 24000, indiaSurgery: 12000, travelAndStay: 4000 },
    },
    hospitalStay: "SAMPLE: confirmed by treating team",
    recoveryDuration: "SAMPLE: confirmed by treating team",
  },
  {
    id: "dental-care",
    name: "Dental treatment",
    category: "Dental",
    sampleCosts: {
      US: { home: 12000, indiaSurgery: 4000, travelAndStay: 2500 },
      UK: { home: 7000, indiaSurgery: 4000, travelAndStay: 2500 },
    },
    hospitalStay: "SAMPLE: depends on treatment",
    recoveryDuration: "SAMPLE: confirmed by treating team",
  },
  {
    id: "oncology-care",
    name: "Oncology care",
    category: "Oncology",
    sampleCosts: {
      US: { home: 90000, indiaSurgery: 24000, travelAndStay: 5000 },
      UK: { home: 42000, indiaSurgery: 24000, travelAndStay: 5000 },
    },
    hospitalStay: "SAMPLE: confirmed by treating team",
    recoveryDuration: "SAMPLE: confirmed by treating team",
  },
] as const;

export const sampleHospitalProfiles = [
  {
    id: "sample-profile-one",
    label: "Sample partner profile 01",
    city: "SAMPLE city — to be confirmed",
    specialty: "Orthopedics",
    accreditation: "Not verified",
  },
  {
    id: "sample-profile-two",
    label: "Sample partner profile 02",
    city: "SAMPLE city — to be confirmed",
    specialty: "Cardiac",
    accreditation: "Not verified",
  },
  {
    id: "sample-profile-three",
    label: "Sample partner profile 03",
    city: "SAMPLE city — to be confirmed",
    specialty: "Dental",
    accreditation: "Not verified",
  },
] as const;

export const sampleCoordinationFee =
  "SAMPLE — owner-supplied fee schedule required before launch";

export const conciergeServices = [
  "Multi-hospital quote coordination",
  "Medical visa invitation letter support",
  "Airport transfer coordination",
  "Recovery hotel and apartment options",
  "Local SIM and translator coordination",
  "Post-visit follow-up coordination",
] as const;

export const patientJourney = [
  {
    number: "01",
    title: "Share your needs",
    description:
      "Tell us what you are exploring, your home country, and preferred timing.",
  },
  {
    number: "02",
    title: "Compare options",
    description:
      "We help coordinate hospital quotes for your review with qualified doctors.",
  },
  {
    number: "03",
    title: "Plan the details",
    description:
      "Coordinate travel and non-clinical logistics after you choose a provider.",
  },
  {
    number: "04",
    title: "Travel with support",
    description:
      "Stay in touch with your coordinator for agreed trip and recovery logistics.",
  },
] as const;
