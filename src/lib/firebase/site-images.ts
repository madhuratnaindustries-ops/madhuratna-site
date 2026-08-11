import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./db";
import { SITE_IMAGE_SLOTS, type SiteImageSlot } from "./types";

// Shown until the admin uploads a replacement for that slot.
const DEFAULT_IMAGES: Record<SiteImageSlot, string> = {
  "home-hero":
    "https://plus.unsplash.com/premium_photo-1664298712153-a43bda3f7362?q=80&w=2400&auto=format&fit=crop",
  "home-peb-highlight":
    "https://images.unsplash.com/photo-1758789667762-56175fe4601c?q=80&w=1600&auto=format&fit=crop",
  "home-peb-specs":
    "https://images.unsplash.com/photo-1527335988388-b40ee248d80c?q=80&w=1400&auto=format&fit=crop",
  "home-warehousing":
    "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1600&auto=format&fit=crop",
  "about-story":
    "https://plus.unsplash.com/premium_photo-1677172320488-aff30afc0b86?q=80&w=1600&auto=format&fit=crop",
};

function slotDocRef(slot: SiteImageSlot) {
  return doc(db, "siteImages", slot);
}

export async function getSiteImage(slot: SiteImageSlot): Promise<string> {
  try {
    const snap = await getDoc(slotDocRef(slot));
    const data = snap.data() as { dataUrl?: string } | undefined;
    return data?.dataUrl ?? DEFAULT_IMAGES[slot];
  } catch {
    // Public pages must never hard-fail on a Firestore hiccup (rules not
    // deployed yet, transient network issue, etc.) — fall back to defaults.
    return DEFAULT_IMAGES[slot];
  }
}

export async function getSiteImages(): Promise<Record<SiteImageSlot, string>> {
  const entries = await Promise.all(
    SITE_IMAGE_SLOTS.map(async ({ key }) => [key, await getSiteImage(key)] as const),
  );
  return Object.fromEntries(entries) as Record<SiteImageSlot, string>;
}

export async function setSiteImage(slot: SiteImageSlot, dataUrl: string): Promise<void> {
  await setDoc(slotDocRef(slot), { dataUrl, updatedAt: Date.now() });
}
