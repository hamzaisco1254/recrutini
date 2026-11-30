import type { MetadataRoute } from "next";
import { PREP_PACKS, SITE_URL } from "@/lib/brand";
import { INSTRUMENTS } from "@/assessments/registry";

/** Both languages, cross-declared with hreflang so Google serves the right one. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pairs: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "weekly"],
    ["/prepare", 0.95, "weekly"],
    ["/orientation", 0.95, "weekly"],
    ["/book", 0.9, "weekly"],
    ["/sample-report", 0.8, "monthly"],
    ["/reviews", 0.6, "weekly"],
    ["/assessments", 0.8, "monthly"],
    ...INSTRUMENTS.map(
      (i) => [`/assessments/${i.slug}`, 0.6, "monthly"] as [string, number, "monthly"],
    ),
    ["/legal/privacy", 0.3, "yearly"],
    ["/legal/terms", 0.3, "yearly"],
  ];

  const out: MetadataRoute.Sitemap = [];
  for (const [path, priority, changeFrequency] of pairs) {
    const en = `${SITE_URL}${path || "/"}`;
    const fr = `${SITE_URL}/fr${path}`;
    const languages = { en, fr, "x-default": en };
    out.push({ url: en, lastModified: now, changeFrequency, priority, alternates: { languages } });
    out.push({ url: fr, lastModified: now, changeFrequency, priority: priority * 0.95, alternates: { languages } });
  }
  for (const p of PREP_PACKS) {
    out.push({
      url: `${SITE_URL}/book?pack=${p.key}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  return out;
}
