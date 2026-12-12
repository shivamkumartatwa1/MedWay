import Link from "next/link";

function getBookingUrl() {
  const configuredUrl = process.env.CALCOM_BOOKING_URL;
  if (!configuredUrl) {
    return null;
  }

  const bookingUrl = new URL(configuredUrl);
  if (bookingUrl.protocol !== "https:") {
    throw new Error("CALCOM_BOOKING_URL must use HTTPS.");
  }
  return bookingUrl;
}

export function BookingPanel() {
  const bookingUrl = getBookingUrl();
  const embedUrl = bookingUrl ? new URL(bookingUrl) : null;
  embedUrl?.searchParams.set("embed", "true");

  return (
    <section
      id="consultation"
      aria-labelledby="consultation-title"
      className="mx-auto max-w-7xl px-5 py-14 sm:px-8"
    >
      <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal">
            Free video consultation
          </p>
          <h2
            id="consultation-title"
            className="mt-3 text-3xl font-semibold tracking-tight text-navy"
          >
            Talk through the coordination process.
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            A consultation is for non-clinical coordination questions. It is
            not a medical appointment or clinical recommendation.
          </p>
          {bookingUrl ? (
            <Link
              href={bookingUrl.toString()}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-4 font-semibold text-navy hover:border-teal"
            >
              Open booking in a new tab
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
          ) : (
            <p className="mt-5 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
              Online booking will be available after the Cal.com account link is
              configured. You can still submit a quote request.
            </p>
          )}
        </div>
        {embedUrl ? (
          <iframe
            src={embedUrl.toString()}
            title="Schedule a free MedWay video consultation"
            loading="lazy"
            className="h-[720px] w-full rounded-2xl border border-slate-200 bg-white"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div className="flex min-h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-600">
            Booking calendar not connected.
          </div>
        )}
      </div>
    </section>
  );
}
