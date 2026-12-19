import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: Array<{
    path: string;
    changeFrequency: "weekly" | "monthly" | "yearly";
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/services", changeFrequency: "weekly", priority: 0.95 },
    { path: "/services/tally-prime", changeFrequency: "weekly", priority: 0.9 },
    { path: "/services/audit-accounting", changeFrequency: "weekly", priority: 0.9 },
    { path: "/services/law-firm", changeFrequency: "weekly", priority: 0.9 },
    { path: "/services/hr-services", changeFrequency: "weekly", priority: 0.85 },
    { path: "/services/media-house", changeFrequency: "weekly", priority: 0.85 },
    { path: "/about-us", changeFrequency: "monthly", priority: 0.85 },
    { path: "/events", changeFrequency: "weekly", priority: 0.85 },
    { path: "/our-clients", changeFrequency: "monthly", priority: 0.8 },
    { path: "/careers", changeFrequency: "weekly", priority: 0.8 },
    { path: "/contact-us", changeFrequency: "monthly", priority: 0.85 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
