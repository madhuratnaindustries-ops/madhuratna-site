import type { SiteSettings } from "@/lib/firebase/types";

export function organizationSchema(settings: SiteSettings) {
  const url = `https://${settings.domain}`;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.name,
    alternateName: settings.shortName,
    url,
    description: settings.description,
    email: settings.email,
    telephone: settings.phones[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address.full,
      addressCountry: "IN",
    },
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
  domain: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `https://${domain}${item.path}`,
    })),
  };
}
