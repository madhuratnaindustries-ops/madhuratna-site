import { OG_IMAGE_SIZE, renderBrandOgImage } from "@/lib/seo/og-image";

export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderBrandOgImage();
}
