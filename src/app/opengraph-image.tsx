import { createOgImage } from "@/lib/og-image";
import { OG_IMAGE_SIZE, siteConfig } from "@/lib/site";

export const alt = "Vercel Daily";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({ title: siteConfig.tagline });
}
