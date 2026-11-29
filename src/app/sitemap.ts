import { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://bethhaddock.com";

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/warburton`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/insights`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Insights posts from Sanity; if the fetch fails, still serve the static pages.
  let postPages: MetadataRoute.Sitemap = [];
  try {
    const posts: { slug: string; publishedAt?: string | null; _updatedAt?: string }[] =
      await client.fetch(
        `*[_type == "post" && defined(slug.current)]{ "slug": slug.current, publishedAt, _updatedAt }`
      );
    postPages = posts.map((p) => ({
      url: `${baseUrl}/insights/${p.slug}`,
      lastModified: new Date(p._updatedAt ?? p.publishedAt ?? Date.now()),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    }));
  } catch {
    postPages = [];
  }

  return [...staticPages, ...postPages];
}
