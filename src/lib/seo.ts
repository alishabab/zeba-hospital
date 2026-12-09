import type { Metadata } from "next";
import { data } from "@/lib/data";

export const pagePaths = {
  home: "/",
  gallery: "/gallery/",
  departments: "/departments/",
  doctors: "/doctors/",
  about: "/about/",
  appointment: "/appointment/",
} as const;

const configuredUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || data.seo.siteUrl);
if (!["https:", "http:"].includes(configuredUrl.protocol)) {
  throw new Error("The SEO site URL must use https:// or http://.");
}
configuredUrl.search = "";
configuredUrl.hash = "";
configuredUrl.pathname = `${configuredUrl.pathname.replace(/\/+$/, "")}/`;
export const siteUrl = configuredUrl;

/** Resolve from the site's base path, including GitHub Pages project directories. */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return new URL(path).toString();
  return new URL(path.replace(/^\/+/, ""), siteUrl).toString();
}

export function buildPageMetadata({
  path,
  title,
  description,
  absoluteTitle = false,
}: {
  path: string;
  title: string;
  description: string;
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${data.hospital.name}`;
  const url = absoluteUrl(path);
  const image = { url: absoluteUrl(data.media.image), alt: data.hospital.name };

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: data.seo.locale,
      siteName: data.hospital.name,
      title: fullTitle,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export function pageMetadata(page: keyof typeof pagePaths): Metadata {
  return buildPageMetadata({
    ...data.seo.pages[page],
    path: pagePaths[page],
    absoluteTitle: page === "home",
  });
}

export function hospitalStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Hospital",
        "@id": `${absoluteUrl()}#hospital`,
        name: data.hospital.name,
        url: absoluteUrl(),
        description: data.seo.pages.home.description,
        image: absoluteUrl(data.media.image),
        logo: absoluteUrl(data.hospital.logo),
        address: { "@type": "PostalAddress", ...data.hospital.postalAddress },
        ...(data.hospital.phone ? { telephone: data.hospital.phone } : {}),
        ...(data.hospital.email ? { email: data.hospital.email } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl()}#website`,
        name: data.hospital.name,
        url: absoluteUrl(),
        inLanguage: data.seo.locale.replace("_", "-"),
        publisher: { "@id": `${absoluteUrl()}#hospital` },
      },
    ],
  };
}
