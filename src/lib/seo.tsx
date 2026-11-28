import type { Metadata } from "next";
import { site, listedUnits, allClients } from "./site";

/** Renders a JSON-LD <script> block. Safe in server and client components. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped so it cannot close the tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;

type PageMetaInput = {
  path: string;
  /** Page title without the brand; the root layout appends " | SBB Mouldings". */
  title: string;
  description: string;
  noindex?: boolean;
};

/** Unique title, description, canonical URL and social-share tags per page. */
export function pageMetadata({ path, title, description, noindex }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: abs(path) },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url: abs(path),
      title: `${title} | ${site.name}`,
      description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: ["/og-image.png"],
    },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

export function organizationSchema() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/icon.png`,
    description: site.description,
    slogan: site.tagline,
    foundingDate: site.foundingDate,
    email: site.email,
    ...(site.phone ? { telephone: site.phone } : {}),
    address: listedUnits[0]
      ? {
          "@type": "PostalAddress",
          streetAddress: listedUnits[0].street,
          addressLocality: listedUnits[0].locality,
          addressRegion: listedUnits[0].region,
          postalCode: listedUnits[0].postalCode,
          addressCountry: "IN",
        }
      : undefined,
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: site.stats.professionals },
    knowsAbout: [
      "Injection moulding",
      "Plastic component assembly",
      "Cassette AC assembly",
      "Automotive components",
      "IATF 16949",
    ],
    ...(sameAs.length ? { sameAs } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      ...(site.phone ? { telephone: site.phone } : {}),
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
  };
}

export function localBusinessSchemas() {
  return listedUnits.map((u) => ({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/contact-us#${u.id}`,
    name: `${site.name} — ${u.shortName}`,
    parentOrganization: { "@id": `${site.url}/#organization` },
    url: `${site.url}/contact-us`,
    email: site.email,
    ...(site.phone ? { telephone: site.phone } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: u.street,
      addressLocality: u.locality,
      addressRegion: u.region,
      postalCode: u.postalCode,
      addressCountry: "IN",
    },
  }));
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqSchema(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function clientsSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SBB Mouldings clients",
    itemListElement: allClients.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Organization", name: c.name },
    })),
  };
}

/** Route layout helper: metadata + breadcrumb (+ optional FAQ) JSON-LD. */
export function RouteSchema({
  name,
  path,
  faqs,
}: {
  name: string;
  path: string;
  faqs?: readonly { question: string; answer: string }[];
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name, path }])} />
      {faqs && faqs.length > 0 && <JsonLd data={faqSchema(faqs)} />}
    </>
  );
}
