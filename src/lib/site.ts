function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

export const siteConfig = {
  name: "Vercel Daily",
  tagline: "News for people who build the web.",
  description:
    "Vercel Daily is a fictional news publication covering engineering, AI, design, security and the developer community.",
  url: resolveSiteUrl(),
} as const;
