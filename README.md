# MedWay Phase 1 MVP

MedWay is a non-clinical coordination website for people exploring treatment
and travel options in India. It does not provide medical advice, diagnose,
treat, own hospitals, or make provider recommendations. All clinical decisions
remain with qualified doctors.

## Phase 1 pages

- `/` — home, SAMPLE cost calculator, patient journey, fee transparency,
  booking and FAQ
- `/treatments` — SAMPLE treatment cost comparisons
- `/hospitals` — filterable SAMPLE provider placeholders; no real providers or
  accreditation claims are included
- `/how-it-works` — non-clinical coordination services
- `/quote` — four-step quote request and optional private report upload,
  supporting US, UK and other home countries
- `/about` — mission, fee philosophy, privacy summary, terms and disclaimer
- `/admin/login` and `/admin` — restricted admin sign-in and lead dashboard

All illustrative data, including sample estimates, exchange rates, placeholder
profiles and the pending fee schedule, is centralized in
[`src/data/sample-content.ts`](./src/data/sample-content.ts). Replace it only
with owner-verified data. Do not publish SAMPLE content as real provider,
accreditation, testimonial, price or fee claims.

## Local development

Requirements: Node.js 20.9 or later and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>. Public pages can be previewed without third-party
credentials. Quote submission, admin access, online booking, WhatsApp and email
delivery require the corresponding environment values and accounts below.

Useful checks:

```bash
npm run lint
npm run build
npm run start
```

## Environment variables

Copy `.env.example` to `.env.local` for local work. `.env.local` is ignored by
Git. Never commit keys or paste them into source files.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical production origin, e.g. your HTTPS domain |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/publishable key; safe for browser use with RLS |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only Supabase service-role secret; never expose to a browser |
| `CRON_SECRET` | Bearer token protecting the scheduled report-retention endpoint |
| `RATE_LIMIT_SALT` | Server-only secret used to hash IP addresses for quote rate limiting |
| `ADMIN_EMAILS` | Comma-separated allowlist of administrator email addresses |
| `BREVO_API_KEY` | Server-only Brevo API key for transactional email |
| `BREVO_SENDER_EMAIL` | Verified sender address for transactional email; sender name is MedWay |
| `CALCOM_BOOKING_URL` | HTTPS Cal.com event link; enables the embedded booking calendar |
| `WHATSAPP_PHONE_NUMBER` | International WhatsApp number; digits with country code |

If booking or WhatsApp is not configured, its control is not presented as a
working contact method. If Brevo is not configured or delivery fails, the
quote request is still saved and the confirmation screen says so explicitly.

## Supabase setup and security

1. Create a Supabase account under the owner's email and create a project in
   the intended production region.
2. In **Project Settings → API**, copy the project URL and anon/publishable key
   into `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Copy
   the service-role key into `SUPABASE_SERVICE_ROLE_KEY` as a server-only
   secret. Never use the service-role key in client code or a `NEXT_PUBLIC_*`
   variable.
3. In the Supabase **SQL Editor**, run
   [`supabase/migrations/20261212000000_create_leads_and_private_reports.sql`](./supabase/migrations/20261212000000_create_leads_and_private_reports.sql).
   It creates the `leads` table, enables RLS, restricts reads and updates to
   admin-role users, and creates the private `medical-reports` bucket with a
   4 MB limit and PDF/JPG/PNG MIME allowlist.
4. In the Supabase **SQL Editor**, also run
   [`supabase/migrations/20261214000000_create_quote_rate_limits.sql`](./supabase/migrations/20261214000000_create_quote_rate_limits.sql).
   It creates the private rate-limit table and its atomic service-role-only
   counter function. The application stores only a salted SHA-256 IP hash.
5. In **Authentication → Providers**, enable email/password sign-in. Disable
   public sign-ups; administrators should be created/invited by the owner.
   Verify each admin email and use a strong unique password. Require MFA for
   admin accounts in the project settings where available.
6. Assign the `admin` value in the user's **app metadata** using the Supabase
   SQL Editor (replace the address with the verified admin email):

   ```sql
   update auth.users
   set raw_app_meta_data =
     coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'admin@example.com';
   ```

   Add the same address to `ADMIN_EMAILS`. Admin access requires both the
   server allowlist and the server-controlled `app_metadata.role = 'admin'`.
   Do not put this role in user-editable metadata.
7. Configure the Supabase Auth site URL and redirect URLs for localhost and the
   production domain. Keep public lead creation behind the server endpoint;
   the database has no anon insert/read policy. The server validates fields,
   consent, file type and file signatures before using its service role.
8. Test a lead and report upload in a non-production project first. Confirm
   anon users cannot read leads or storage objects and that a non-admin cannot
   sign into the dashboard.

Reports are stored under randomized lead-specific paths in a private bucket.
Supabase-managed encryption at rest and HTTPS transport protect the stored
objects. Only the server-side admin report endpoint can mint download links,
and those links expire after 60 seconds. The browser never receives a
service-role key. The upload accepts PDF, JPEG and PNG files up to 4 MB. A
report is optional; the consent checkbox is required for every quote request.

Reports whose lead `updated_at` is more than 90 days old are removed daily at
03:00 UTC by the protected Vercel Cron endpoint. The job deletes objects from
the private bucket before clearing `report_path`; it never deletes lead rows
and logs counts only. Quote submissions are limited to 10 per IP per rolling
24-hour window. Set distinct, randomly generated `CRON_SECRET` and
`RATE_LIMIT_SALT` values in local/deployment secrets; never expose either to
the browser. Changing the salt resets existing IP rate-limit buckets.

## Third-party account setup

### Brevo transactional email

1. Create a Brevo account under the owner's email.
2. Add and verify the sending domain in Brevo DNS settings. Configure the
   required SPF/DKIM records with the domain host.
3. Create an API key for transactional email and store it as `BREVO_API_KEY`
   in local/deployment secrets.
4. Set `BREVO_SENDER_EMAIL` to a verified sender address on that domain and
   `ADMIN_EMAILS` to the comma-separated lead-alert recipients. The sender name
   is set to MedWay. Do not use an unverified sender in production.
5. Submit a test quote and verify the patient confirmation and admin alert.
   Neither email contains a report attachment or treatment details.

### Cal.com booking

1. Create a Cal.com account owned by the business and verify its email.
2. Create an event named for a non-clinical coordination consultation. Set its
   duration, availability, video-call method and host.
3. Confirm the event uses the invitee's local time zone and test the public
   booking link.
4. Set that HTTPS event link as `CALCOM_BOOKING_URL`. The home page embeds the
   calendar and also provides a link to open it separately.

### WhatsApp click-to-chat

1. Register a business-controlled WhatsApp Business number and complete the
   account profile.
2. Add the number including its country calling code to
   `WHATSAPP_PHONE_NUMBER` (digits only or a formatted international number).
3. Test the floating chat link on desktop and mobile. Its prefilled text does
   not include patient details or medical information.

## Vercel deployment

1. Create a Vercel account under the owner's email and import the owned GitHub
   repository.
2. Add the environment variables from `.env.example` in Vercel **Project
   Settings → Environment Variables**. Use production secrets for production,
   and separate test credentials for Preview. Keep `SUPABASE_SERVICE_ROLE_KEY`
   server-only. Configure `CRON_SECRET` and `RATE_LIMIT_SALT` as strong,
   distinct server-side secrets.
3. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain. Add the production
   origin and preview origins to Supabase Auth redirect settings.
4. Apply the migration to the production Supabase project and verify its RLS,
   private bucket, storage policies and rate-limit function before accepting
   leads.
5. Deploy, then smoke-test all six public pages, the currency selector,
   calculator, quote submission, private report access, admin status updates,
   Cal.com booking, WhatsApp and email. Test admin denial and non-admin denial.
6. Connect the owner-controlled domain in Vercel, verify HTTPS, and submit the
   sitemap at `/sitemap.xml` to search engines.

## Done / pending checklist

### Done in this repository

- [x] Next.js, TypeScript, Tailwind design foundation and shared navigation
- [x] Six blueprint pages with responsive layouts and non-clinical disclaimer
- [x] Persistent USD/GBP/EUR/INR selection and SAMPLE currency conversion
- [x] SAMPLE calculator, clearly excluding the unapproved coordination fee
- [x] Four-step quote request with required consent and optional report upload
- [x] Supabase schema, RLS policies and private storage bucket migration
- [x] Daily 90-day medical report retention job and per-IP quote rate limit
- [x] Admin authentication, allowlist, status dashboard and 60-second report
      links
- [x] Brevo transactional emails, Cal.com embed and WhatsApp click-to-chat integration
      points
- [x] Metadata, canonical URLs, robots/sitemap, FAQ and MedicalWebPage
      structured data
- [x] `npm run lint` and `npm run build` pass without third-party credentials

### Pending owner input / launch work

- [ ] Create accounts, apply the database migration and configure environment
      secrets in local and Vercel environments
- [ ] Add owner-verified hospitals, specialists, accreditation evidence,
      testimonials, current prices and the actual flat coordination fee; remove
      SAMPLE markers only after verification and legal approval
- [ ] Set up Brevo sender-domain verification, Cal.com event and WhatsApp
      Business number
- [ ] Review privacy notice, terms, disclaimers, consent language and
      jurisdictional requirements with qualified counsel
- [ ] Configure production domain, production Supabase Auth URLs and monitoring;
      run end-to-end checks with test accounts
- [ ] Deploy to Vercel and verify the live site and all integrations

Phase 2 items (patient portal, payments and multilingual support) are
intentionally out of scope.
