import { MetadataRoute } from "next";
import { getAllJobs } from "@/data/careers";
import { getAllPosts } from "@/data/blog";
import { HOMEPAGE_LAST_UPDATED_ISO } from "@/data/home-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ninetoninehub.com";

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(HOMEPAGE_LAST_UPDATED_ISO),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about-nine-to-nine-hub-uae`,
      lastModified: new Date("2026-12-21"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/digital-marketing-services-dubai`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/seo`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/social-media`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/video-production`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/web-development`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/logo-brand-design`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/paid-ads`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/portfolio`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/career`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const seenBlogSlugs = new Set<string>();
  const blogPages: MetadataRoute.Sitemap = getAllPosts()
    .filter((post) => {
      if (seenBlogSlugs.has(post.slug)) return false;
      seenBlogSlugs.add(post.slug);
      return true;
    })
    .map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  const jobPages: MetadataRoute.Sitemap = getAllJobs().map((job) => ({
    url: `${baseUrl}/career/${job.slug}`,
    lastModified: new Date(job.datePosted),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages, ...jobPages];
}
