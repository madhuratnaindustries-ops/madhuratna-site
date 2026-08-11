import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./db";
import type { SiteSettings } from "./types";

// Falls back to these if the admin hasn't saved settings yet, so the site
// never looks broken before /admin/settings has been touched.
export const DEFAULT_SETTINGS: SiteSettings = {
  name: "Madhu Ratna Industries",
  shortName: "Madhu Ratna",
  tagline: "Build Future",
  domain: "www.madhuratnaindustrys.com",
  description:
    "Industry leaders in turnkey Pre-Engineered Steel Buildings (PEB), heavy structural fabrication, high-tensile sheeting & insulation supply, and industrial warehousing leasing.",
  heroHeadline: "Engineering & Manufacturing Might",
  heroSubline:
    "Empowering industrial growth across India with state-of-the-art structural steel fabrication, high-precision PEB engineering, premium material supply, and flexible warehousing asset leasing models.",
  gstin: "27ARRPM4838Q1ZO",
  phones: ["+91 8600076365", "+91 8668585724"],
  email: "madhuratnaindustries@gmail.com",
  address: {
    line1: "Plot No. 06, Godhani Road, Chandrikapure Layout",
    line2: "Near Godhani Railway Station, Godhani, Koradi",
    line3: "District Nagpur, Maharashtra - 441111",
    full: "Plot No. 06, Godhani Road, Chandrikapure Layout, Near Godhani Railway Station, Godhani, Koradi, District Nagpur, Maharashtra - 441111",
  },
  warrantyMonths: 36,
  deploymentDays: 90,
  socialLinks: [],
};

const settingsDocRef = doc(db, "settings", "site");

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const snap = await getDoc(settingsDocRef);
    if (!snap.exists()) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...(snap.data() as Partial<SiteSettings>) };
  } catch {
    // Public pages must never hard-fail on a Firestore hiccup (rules not
    // deployed yet, transient network issue, etc.) — fall back to defaults.
    return DEFAULT_SETTINGS;
  }
}

export async function updateSiteSettings(input: SiteSettings): Promise<void> {
  await setDoc(settingsDocRef, input);
}

export function emailHref(settings: SiteSettings) {
  return `mailto:${settings.email}`;
}

export function primaryPhoneHref(settings: SiteSettings) {
  return `tel:${settings.phones[0]?.replace(/\s/g, "") ?? ""}`;
}

export function whatsappHref(settings: SiteSettings) {
  return `https://wa.me/${(settings.phones[0] ?? "").replace(/\D/g, "")}`;
}
