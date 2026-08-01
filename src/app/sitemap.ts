import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { orixas } from "@/lib/data/orixas";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/instituto`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/instituto/historia`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/oluwo`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/araba`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/familia`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/iyanifa`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/criancas-no-ifa`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/projeto-cem-idosos`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/ifa`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/isese`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/filosofia`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/egungun`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/orixas`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/cursos`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/eventos`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/biblioteca`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/galeria`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/faq`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/contato`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const orixaRoutes: MetadataRoute.Sitemap = orixas.map((orixa) => ({
    url: `${base}/orixas/${orixa.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...orixaRoutes];
}
