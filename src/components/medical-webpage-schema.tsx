import { sampleProcedures } from "@/data/sample-content";

export function MedicalWebPageSchema() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "SAMPLE treatment cost comparisons",
    description:
      "Illustrative treatment cost examples for planning only. This page does not provide medical advice, and all clinical decisions remain with qualified doctors.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: sampleProcedures.map((procedure, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: procedure.name,
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
