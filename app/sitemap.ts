import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const base = configured || (process.env.NODE_ENV === "development" ? "http://localhost:3000" : "");
  if (!base) return [];

  let origin: string;
  try {
    const parsed = new URL(base);
    if (parsed.protocol !== "https:" && parsed.hostname !== "localhost") return [];
    origin = parsed.origin;
  } catch {
    return [];
  }

  return ["", "/product", "/business", "/about", "/contact", "/privacy", "/terms"].map((path) => ({
    url: `${origin}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
