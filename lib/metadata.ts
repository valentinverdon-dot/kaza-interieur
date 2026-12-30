import type { Metadata } from "next";
import {
  SITE_URL,
  INDEXABLE,
  SOCIAL_IMAGE_ALT,
  SOCIAL_IMAGE_URL,
} from "@/lib/site-config";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: `/${string}` | "/";
  index?: boolean;
  image?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
};

export function createPageMetadata({
  title,
  description,
  path,
  index = true,
  image,
}: PageMetadataOptions): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const socialTitle = title.endsWith(" | Kaza") ? title : `${title} | Kaza`;
  const socialImage = {
    url: image?.url ?? SOCIAL_IMAGE_URL,
    width: image?.width ?? 1200,
    height: image?.height ?? 630,
    alt: image?.alt ?? SOCIAL_IMAGE_ALT,
  };

  return {
    title: path === "/" ? { absolute: socialTitle } : title,
    description,
    alternates: {
      canonical: url,
    },
    robots: { index: INDEXABLE && index, follow: INDEXABLE },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: "Kaza Intérieur",
      locale: "fr_FR",
      type: "website",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: socialImage.url, alt: socialImage.alt }],
    },
  };
}
