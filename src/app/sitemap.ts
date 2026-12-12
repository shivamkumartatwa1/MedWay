import type { MetadataRoute } from "next";

const publicPaths = [
  "/",
  "/treatments",
  "/hospitals",
  "/how-it-works",
  "/quote",
  "/about",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return publicPaths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
