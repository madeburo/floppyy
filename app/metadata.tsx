import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const image = {
    url: "/og-image.jpg",
    width: 1500,
    height: 844,
    alt: "Floppyy desktop with Winamp, Netscape Navigator and the blue floppy disk logo",
  };
  const pageTitle = `${title} | Floppyy`;
  return {
    title: pageTitle,
    description,
    alternates: { canonical: path },
    robots: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: path,
      siteName: "Floppyy",
      locale: "en_US",
      images: [image],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: pageTitle, description, images: [image] },
  };
}

export const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "Floppyy",
  inLanguage: "en",
};

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
