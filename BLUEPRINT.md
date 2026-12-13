# International Medical Tourism Concierge Website

**Phase 1 MVP Blueprint:** high-trust lead generation, cost comparison and patient coordination platform.

## 1. Project Overview and Brand

The platform connects international patients (primarily from the US, UK and other high-cost healthcare markets) with accredited hospitals in India.

- The agency does **not** provide medical advice or own hospitals.
- It charges a transparent **flat coordination fee**.
- It manages non-clinical logistics: hospital quote comparisons, medical visas, airport pickups, recovery stays and post-surgery assistance.

**Core brand principle: "You Coordinate. They Treat."**

The site must look like a clinical-luxury international healthcare service, never a cluttered travel agency or discount tour portal. Every page must reinforce trust, pricing transparency and easy communication for patients aged 45+ and their families.

### Visual design system

| Use | Colour |
|---|---|
| Authority, headers | Deep Navy `#0F172A` |
| Primary actions, savings highlights | Medical Teal `#0D9488` |
| Readability, backgrounds | Crisp White `#FFFFFF`, Slate Gray `#F8FAFC` |

- **Typography:** modern, legible sans-serif (Inter or Plus Jakarta Sans), generous spacing, high contrast for older users.
- **Trust and legal signals (mandatory):** show JCI/NABH accreditation indicators for partner hospitals. Include a clear non-clinical disclaimer in the footer and quote forms stating that all clinical decisions remain strictly with qualified doctors.

## 2. Sitemap and Page Specifications

The six core pages address the four main patient unknowns: hospital choice, doctor credentials, accommodation and local logistics.

### 2.1 Homepage (conversion hub)

**Objective:** establish trust and demonstrate cost savings within 5 seconds.

- Hero with savings value proposition and two CTAs: "Get Free Treatment Quote" and "Book Free Video Consult"
- Interactive Cost Savings Calculator
- 4-step patient journey strip
- Flat coordination fee transparency block
- Accredited hospital showcase and testimonials

### 2.2 Treatments and Cost Comparison

**Objective:** capture organic SEO traffic and give clear pricing benchmarks.

- Categories: Orthopedics/Knee Replacement, Cardiac, Spine, Dental, Oncology
- Each procedure shows: estimated US cost vs. India surgery cost + travel/stay estimate, expected hospital stay, recovery duration

### 2.3 Accredited Hospitals and Specialists

**Objective:** ease anxiety about clinical quality and doctor expertise.

- Directory filterable by city, specialty and accreditation (JCI/NABH)
- Informational profiles of hospital infrastructure and specialist qualifications
- All inquiries routed through the agency

### 2.4 End-to-End Concierge (How It Works)

**Objective:** remove friction from international travel and recovery.

Detailed breakdown of non-clinical services:

- Multi-hospital quote comparison
- Medical visa invitation letter support
- Airport transfers
- Curated recovery hotels and apartments
- Local SIM and translator support
- Post-op follow-up

### 2.5 Free Quote and Report Upload (lead funnel)

**Objective:** turn visitors into qualified leads without form fatigue.

Frictionless 4-step progressive form:

1. Treatment and home country
2. Patient age and preferred timeline
3. Optional encrypted medical report / X-ray upload
4. Contact details: WhatsApp, email, preferred timezone

### 2.6 About Us and Legal Compliance

**Objective:** build institutional credibility and legal protection.

- Agency mission
- Transparent fee philosophy
- Privacy Policy (medical data handling)
- Terms of Service
- Explicit Non-Clinical Advisory Disclaimer

## 3. Core Technical Features and Integrations

- **Cost Savings Calculator:** user selects home country (e.g. US, UK) and procedure (e.g. Knee Replacement). Shows a side-by-side bar chart: Home Country Surgery vs. India All-In (surgery + flights, stay and recovery) = Net Potential Savings.
- **Multi-currency toggle:** persistent header switcher (USD, GBP, EUR, INR) that updates all treatment estimates and the flat fee across the site.
- **Secure report upload:** PDFs and X-rays stored in encrypted private cloud storage, accessed only through time-limited signed URLs.
- **Admin lead view:** simple dashboard or CRM view with status tracking: New Lead → Quotes Sent → Visa Applied → Arrived → Completed.
- **Consultation booking:** embedded Cal.com or Calendly widget that detects the patient's local timezone.
- **WhatsApp:** floating WhatsApp Business button with pre-filled inquiry text.
- **Speed and SEO:** sub-2-second load times for US/UK visitors through edge CDN, mobile-first responsive layout, semantic HTML, FAQ and Medical schema markup.

## 4. Recommended Tech Stack and Security

| Layer | Technology | Key requirement |
|---|---|---|
| Frontend | Next.js (React) + Tailwind CSS | Server-side rendering for SEO, fast global performance, clean responsive UI |
| Backend and database | Supabase (PostgreSQL) or FastAPI + PostgreSQL | Structured lead storage, admin authentication, clean API endpoints |
| File storage and security | Supabase Storage or AWS S3 (private buckets) | Mandatory HTTPS/SSL, encrypted storage for medical reports, signed URLs only |
| Integrations | Cal.com / Calendly, Resend / SendGrid, WhatsApp | Automated lead confirmation emails, instant WhatsApp routing, timezone sync |
| Hosting and CDN | Vercel or Cloudflare Pages | Global edge caching for instant page loads in the US and EU |

## 5. Roadmap

### Phase 1: MVP (build this now; target 2 to 3 weeks)

- Complete responsive website (all 6 core pages)
- Interactive Cost Savings Calculator
- Multi-currency toggle
- 4-step quote funnel with encrypted report upload
- Admin lead dashboard
- WhatsApp and Calendly (or Cal.com) integration
- Live deployment

### Phase 2: Scale (do NOT build yet)

- Patient login portal (live visa, hospital quote and itinerary tracker)
- International payment gateway (Stripe/Razorpay) for coordination fees
- Multilingual support (Arabic, French, Russian)

## 6. Handover Requirements

- Domain, hosting, database and third-party accounts registered under the owner's email
- Full GitHub repository ownership with clean documentation

## Content Note

Hospital examples, treatment cost comparisons and fee models are illustrative, for layout and functional scoping only. Final copy and disclaimers will be supplied before launch.
