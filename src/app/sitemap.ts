import type { MetadataRoute } from "next";

const BASE_URL = "https://kprzukowo.pl";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "yearly", priority: 1 },
  ];
}
