import type { LucideIcon } from "lucide-react";
import { Building2, Cog, Layers, Warehouse } from "lucide-react";

export type Capability = {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  image: string;
};

export const capabilities: Capability[] = [
  {
    slug: "peb-heavy-steel-sheds",
    title: "PEB & Heavy Steel Sheds",
    icon: Building2,
    summary:
      "Precision-engineered Pre-Engineered Steel Buildings, industrial sheds, process plant structures, and heavy crane gantry systems designed for maximum spatial efficiency.",
    image:
      "https://images.unsplash.com/photo-1527335988388-b40ee248d80c?q=80&w=1400&auto=format&fit=crop",
  },
  {
    slug: "custom-metal-fabrication",
    title: "Custom Metal Fabrication",
    icon: Cog,
    summary:
      "Advanced off-site workshop fabrication of built-up I-sections, primary framing beams, secondary Z/C purlins, trusses, and specialized industrial steel members.",
    image:
      "https://plus.unsplash.com/premium_photo-1677172320488-aff30afc0b86?q=80&w=1400&auto=format&fit=crop",
  },
  {
    slug: "sheeting-insulation-supply",
    title: "Sheeting & Insulation Supply",
    icon: Layers,
    summary:
      "High-tensile Bare Galvalume & Color-Coated profile sheets, XLPE foam insulation, Glasswool, Rockwool panels, gutters, and corrosion-resistant fasteners.",
    image:
      "https://plus.unsplash.com/premium_photo-1763974479149-21aeb2ee0b24?q=80&w=1400&auto=format&fit=crop",
  },
  {
    slug: "warehousing-leasing",
    title: "Warehousing Leasing",
    icon: Warehouse,
    summary:
      "Flexible long-term lease frameworks, build-to-suit industrial warehouse rentals, full maintenance warranties, and transparent buy-back/residual options.",
    image:
      "https://images.unsplash.com/photo-1780367261654-45395777b560?q=80&w=1400&auto=format&fit=crop",
  },
];

export const pebFeatures = [
  {
    title: "Complete Turnkey Integration",
    description:
      "Single-point responsibility from initial 3D frame structural analysis and detailing to shop fabrication, site logistics, and rapid erection.",
  },
  {
    title: "Custom Structural Framing",
    description:
      "Design and manufacturing of clear-span Pre-Engineered Buildings (PEB), heavy conventional industrial sheds, and multi-story steel structures.",
  },
  {
    title: "State-of-the-Art Material Ecosystem",
    description:
      "Authorized supplier of high-tensile Galvalume sheeting, thermal/acoustic insulation, purlins, and complete weather-sealing accessories.",
  },
  {
    title: "Asset & Lease Solutions",
    description:
      "Capital-optimized build-to-suit and operational leasing frameworks engineered for rapid scaling without large upfront capex.",
  },
];

export const pebSpecs = [
  {
    title: "Primary Steel Framing",
    description:
      "Heavy-duty built-up and hot-rolled structural sections manufactured strictly using Grade YST 240 / E250 high-tensile steel.",
  },
  {
    title: "Secondary Structural Members",
    description:
      "Precision cold-formed high-torsion 'Z' and 'C' purlins and girts for seamless roof and wall load dispersion.",
  },
  {
    title: "Cladding & Enclosures",
    description:
      "Durable Galvalume roofing and color-coated wall profile panels designed for extreme weather resistance and longevity.",
  },
  {
    title: "Industrial Customizations",
    description:
      "Integrated provisions for heavy overhead EOT cranes, mezzanine office floors, roof monitors, and canopy extensions.",
  },
];

export const executionGuarantees = [
  "Comprehensive 36-month structural workmanship warranty coverage.",
  "Advanced 3D Frame Structural Modeling for 100% precision fitment.",
  "Structures engineered for severe wind pressure, seismic zones, and heavy roof loads.",
  "Strict compliance with site safety, environmental guidelines, and Quality Assurance plans.",
];

export const whyPartner = [
  {
    title: "End-to-End Single Point Accountability",
    description:
      "Complete control over engineering, manufacturing, material supply, logistics, and erection ensures zero delay gaps between phases.",
  },
  {
    title: "Rapid Deployment Timelines",
    description:
      "Standardized off-site fabrication workflows enable completed project handovers in as little as 90 days.",
  },
  {
    title: "Capital Efficiency & Leasing Options",
    description:
      "Adaptable commercial models including direct supply, build-to-suit rentals, and asset buy-back frameworks.",
  },
  {
    title: "Uncompromising Quality Standards",
    description:
      "Strict compliance with Indian Standard (IS) codes, mill-certified raw materials, and a 36-month structural warranty.",
  },
];

export const deliveryRoadmap = [
  {
    step: "1",
    title: "Design & Engineering",
    description:
      "3D Structural Frame Analysis, Load Calculations & Shop Detailing.",
  },
  {
    step: "2",
    title: "Material Sourcing",
    description:
      "IS-Compliant Raw Steel Sourcing & Mill Certification Verification.",
  },
  {
    step: "3",
    title: "Workshop Fabrication",
    description:
      "Precision Cutting, Automated Welding, Assembly & Primer Coating.",
  },
  {
    step: "4",
    title: "On-Site Erection",
    description: "Site Dispatch, Structural Alignment, Inspection & Handover.",
  },
];
