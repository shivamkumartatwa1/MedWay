export function WhatsAppContact() {
  const configuredNumber = process.env.WHATSAPP_PHONE_NUMBER;
  if (!configuredNumber) {
    return null;
  }

  const phoneNumber = configuredNumber.replace(/\D/g, "");
  if (phoneNumber.length < 8 || phoneNumber.length > 15) {
    throw new Error(
      "WHATSAPP_PHONE_NUMBER must be an international number of 8 to 15 digits.",
    );
  }

  const message =
    "Hello, I would like to learn about treatment coordination and travel planning in India.";
  const href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with MedWay on WhatsApp (opens in a new tab)"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-14 items-center justify-center rounded-full bg-teal px-5 font-semibold text-white shadow-lg transition-colors hover:bg-teal-dark"
    >
      WhatsApp us
    </a>
  );
}
