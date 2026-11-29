import { MetadataRoute } from "next";
import { allBlogPosts } from "@/data/blogs";
import { isRtcStore } from "@/hooks/useStore";

const DEFAULT_MAIN_URL = "https://www.sartajfoods.jp";
const DEFAULT_API_URL = "https://api.sartajfoods.jp/api/v1";

async function getAllProductSlugs(isRtc: boolean, apiUrl: string): Promise<string[]> {
  const slugs: string[] = [];
  let page = 1;
  const limit = 100;

  const headers: Record<string, string> = {};
  if (isRtc) {
    headers["x-store-scope"] = "rtc";
  }

  try {
    while (true) {
      const res = await fetch(`${apiUrl}/customer/products?page=${page}&limit=${limit}`, {
        headers,
        next: { revalidate: 86400 },
      });

      if (!res.ok) break;

      const json = await res.json();
      const products: any[] = json?.data?.products ?? json?.data ?? [];

      if (!products?.length) break;

      products.forEach((p: any) => {
        const slug = p?.slug;
        if (slug) slugs.push(String(slug));
      });

      const total = json?.meta?.total ?? 0;
      const totalPages = Math.ceil(total / limit);
      if (page >= totalPages) break;

      page++;
    }
  } catch (e) {
    console.error("[sitemap] Failed to fetch products:", e);
  }

  return slugs;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const isRtc = isRtcStore();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_MAIN_URL;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL;

  const staticRoutes: MetadataRoute.Sitemap = isRtc
    ? [
        { url: siteUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
        {
          url: `${siteUrl}/products`,
          lastModified: new Date(),
          changeFrequency: "daily",
          priority: 0.9,
        },
        {
          url: `${siteUrl}/contact-us`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.5,
        },
        {
          url: `${siteUrl}/faq`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.4,
        },
        {
          url: `${siteUrl}/terms`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.3,
        },
        {
          url: `${siteUrl}/privacy`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.3,
        },
      ]
    : [
        { url: siteUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
        {
          url: `${siteUrl}/products`,
          lastModified: new Date(),
          changeFrequency: "daily",
          priority: 0.9,
        },
        {
          url: `${siteUrl}/sale`,
          lastModified: new Date(),
          changeFrequency: "daily",
          priority: 0.8,
        },
        {
          url: `${siteUrl}/blog`,
          lastModified: new Date(),
          changeFrequency: "weekly",
          priority: 0.6,
        },
        {
          url: `${siteUrl}/about-us`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.5,
        },
        {
          url: `${siteUrl}/contact-us`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.5,
        },
        {
          url: `${siteUrl}/faq`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.4,
        },
        {
          url: `${siteUrl}/terms`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.3,
        },
        {
          url: `${siteUrl}/privacy`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.3,
        },
      ];

  const productSlugs = await getAllProductSlugs(isRtc, apiUrl);
  const productRoutes: MetadataRoute.Sitemap = productSlugs.map((slug) => ({
    url: `${siteUrl}/products/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = !isRtc
    ? allBlogPosts.map((post) => ({
        url: `${siteUrl}/blog/${post.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      }))
    : [];

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
