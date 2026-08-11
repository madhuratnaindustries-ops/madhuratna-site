export type Project = {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  area: string;
  summary: string;
  description: string[];
  highlights: string[];
  coverImage: string;
  gallery: string[];
};

/**
 * Real project engagements. Cover/gallery photos are placeholder stock
 * imagery until actual site photos are provided — swap the `coverImage`
 * and `gallery` URLs per project once available. Pricing and contract
 * value details are intentionally excluded from this public showcase.
 */
export const projects: Project[] = [
  {
    slug: "ramco-cement-plant-maksi",
    title: "RAMCO Cement Plant — PEB Structure Erection",
    category: "PEB Structure Erection & Allied Works",
    location: "Maksi Industrial Area, Maksi, Madhya Pradesh",
    year: "2026",
    area: "980 MT Structural Steel Erection",
    summary:
      "Complete PEB structure erection and allied works, including roofing replacement and repainting, for a cement plant facility at Maksi Industrial Area.",
    description: [
      "Executed comprehensive PEB structure erection and allied works for the RAMCO Cement Plant at Maksi Industrial Area, Madhya Pradesh, covering new structural erection alongside refurbishment of existing plant infrastructure.",
      "Scope spanned erection of the PEB building, removal and replacement of existing AC roof sheets with new roofing sheets, strengthening and replacement of existing structural members, and repainting of existing columns, trusses & purlins.",
    ],
    highlights: [
      "980 MT of PEB structural steel erected on site",
      "Removal & replacement of existing AC roof sheeting with new high-tensile roofing sheets",
      "Structural strengthening & replacement of existing members",
      "Two-coat whitewash painting and repainting of existing columns, trusses & purlins",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1527335988388-b40ee248d80c?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1527335988388-b40ee248d80c?q=80&w=1600&auto=format&fit=crop",
      "https://plus.unsplash.com/premium_photo-1664298712153-a43bda3f7362?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1758789667762-56175fe4601c?q=80&w=1600&auto=format&fit=crop",
    ],
  },
  {
    slug: "dilip-buildcon-structural-erection-bhopal",
    title: "Dilip Buildcon Structural Steel Erection — Bhopal",
    category: "Structural Steel Erection",
    location: "Chuna Bhatti, Kolar Road, Bhopal, Madhya Pradesh",
    year: "2026",
    area: "180 MT Structural Steel Erection",
    summary:
      "Structural steel erection, alignment, and final assembly delivered for a Dilip Buildcon Limited project site in Bhopal.",
    description: [
      "Delivered structural steel erection services for a project site for client Dilip Buildcon Limited, located at Chuna Bhatti, Kolar Road, Bhopal, Madhya Pradesh.",
      "Scope covered positioning and alignment of structural members, bolt tightening and final assembly, and safe erection of structural steel, backed by dedicated site supervision and coordination.",
    ],
    highlights: [
      "180 MT of structural steel erected",
      "Positioning, alignment & bolt-tightening of all structural members",
      "Dedicated skilled & unskilled manpower deployment with on-site supervision",
      "Full compliance with client safety norms & site instructions",
    ],
    coverImage:
      "https://plus.unsplash.com/premium_photo-1664298712153-a43bda3f7362?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://plus.unsplash.com/premium_photo-1664298712153-a43bda3f7362?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop",
      "https://plus.unsplash.com/premium_photo-1677172320488-aff30afc0b86?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop",
    ],
  },
  {
    slug: "ghirongi-infra-structural-erection-malanpur",
    title: "Ghirongi Infra Structural Steel Erection — Malanpur",
    category: "Structural Steel Erection",
    location: "Malanpur, Madhya Pradesh",
    year: "2025",
    area: "Structural Steel Erection & Assembly",
    summary:
      "Structural steel erection, assembly, and alignment work executed for Ghirongi Infra at their Malanpur facility.",
    description: [
      "Carried out structural steel erection services for client Ghirongi Infra at Malanpur, Madhya Pradesh.",
      "Scope included structural assembly and alignment work, dedicated site execution and supervision, and manpower deployment in full compliance with safety standards and client site requirements.",
    ],
    highlights: [
      "Complete structural steel erection & assembly",
      "On-site execution & supervision by a dedicated team",
      "Full compliance with safety standards and client site requirements",
      "Proper housekeeping maintained throughout execution",
    ],
    coverImage:
      "https://plus.unsplash.com/premium_photo-1677172320488-aff30afc0b86?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://plus.unsplash.com/premium_photo-1677172320488-aff30afc0b86?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1758789667762-56175fe4601c?q=80&w=1600&auto=format&fit=crop",
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
