export type ProjectRecord = {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  area: string;
  summary: string;
  description: string[];
  highlights: string[];
  createdAt: number;
  updatedAt: number;
};

export type ProjectImageRecord = {
  id: string;
  dataUrl: string;
  isCover: boolean;
  order: number;
  createdAt: number;
};

export type ProjectWithImages = ProjectRecord & {
  coverImage: string;
  gallery: string[];
};

export type QuotationRecord = {
  id: string;
  name: string;
  phone: string;
  email: string;
  details: string;
  createdAt: number;
};

export type SiteSettings = {
  name: string;
  shortName: string;
  tagline: string;
  domain: string;
  description: string;
  heroHeadline: string;
  heroSubline: string;
  gstin: string;
  phones: string[];
  email: string;
  address: {
    line1: string;
    line2: string;
    line3: string;
    full: string;
  };
  warrantyMonths: number;
  deploymentDays: number;
};

export const SITE_IMAGE_SLOTS = [
  { key: "home-hero", label: "Home — Hero Background" },
  { key: "home-peb-highlight", label: "Home — PEB Highlight" },
  { key: "home-peb-specs", label: "Home — PEB Specs" },
  { key: "home-warehousing", label: "Warehousing Leasing (Home & Leasing Page)" },
  { key: "about-story", label: "About — Our Story" },
] as const;

export type SiteImageSlot = (typeof SITE_IMAGE_SLOTS)[number]["key"];
