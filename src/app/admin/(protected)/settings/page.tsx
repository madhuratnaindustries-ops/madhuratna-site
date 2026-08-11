"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Plus, Trash2, Upload } from "lucide-react";
import {
  DEFAULT_SETTINGS,
  getSiteSettings,
  updateSiteSettings,
} from "@/lib/firebase/settings";
import { getSiteImages, setSiteImage } from "@/lib/firebase/site-images";
import {
  SITE_IMAGE_SLOTS,
  SOCIAL_PLATFORMS,
  type SiteImageSlot,
  type SiteSettings,
  type SocialPlatform,
} from "@/lib/firebase/types";
import { compressImageFile } from "@/lib/image";
import { revalidateSite } from "@/lib/actions/revalidate";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-800";

export default function SiteSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [images, setImages] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState<SiteImageSlot | null>(null);
  const fileInputs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    (async () => {
      const [loadedSettings, loadedImages] = await Promise.all([
        getSiteSettings(),
        getSiteImages(),
      ]);
      setSettings(loadedSettings);
      setImages(loadedImages);
      setLoading(false);
    })();
  }, []);

  function field(name: keyof SiteSettings) {
    return {
      value: settings[name] as string,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setSettings((s) => ({ ...s, [name]: e.target.value })),
    };
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      const address = {
        ...settings.address,
        full: [settings.address.line1, settings.address.line2, settings.address.line3]
          .filter(Boolean)
          .join(", "),
      };
      const socialLinks = settings.socialLinks.filter((link) => link.url.trim());
      await updateSiteSettings({
        ...settings,
        phones: settings.phones.filter(Boolean),
        address,
        socialLinks,
      });
      setSettings((s) => ({ ...s, address, socialLinks }));
      setSaved(true);
      await revalidateSite();
    } finally {
      setSaving(false);
    }
  }

  function addSocialLink() {
    setSettings((s) => ({
      ...s,
      socialLinks: [...s.socialLinks, { platform: "instagram", label: "", url: "" }],
    }));
  }

  function updateSocialLink(index: number, patch: Partial<SiteSettings["socialLinks"][number]>) {
    setSettings((s) => ({
      ...s,
      socialLinks: s.socialLinks.map((link, i) => (i === index ? { ...link, ...patch } : link)),
    }));
  }

  function removeSocialLink(index: number) {
    setSettings((s) => ({
      ...s,
      socialLinks: s.socialLinks.filter((_, i) => i !== index),
    }));
  }

  async function handleImageUpload(
    slot: SiteImageSlot,
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadingSlot(slot);
    try {
      const dataUrl = await compressImageFile(file);
      await setSiteImage(slot, dataUrl);
      setImages((prev) => ({ ...prev, [slot]: dataUrl }));
      await revalidateSite();
    } catch {
      alert("Could not upload that image. Please try a different file.");
    } finally {
      setUploadingSlot(null);
      const input = fileInputs.current[slot];
      if (input) input.value = "";
    }
  }

  if (loading) {
    return <p className="text-sm text-slate-500">Loading…</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Site Settings</h1>
      <p className="mt-1 text-sm text-slate-500">
        Company information shown across the site, and the photos used in
        the home page and about page sections.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6"
        >
          <h2 className="font-bold text-slate-900">Company &amp; Contact Information</h2>

          <div>
            <label className={labelClass}>Company Name</label>
            <input {...field("name")} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Short Name</label>
            <input {...field("shortName")} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Tagline</label>
            <input {...field("tagline")} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Website Domain</label>
            <input
              {...field("domain")}
              required
              placeholder="www.example.com"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Company Description</label>
            <textarea
              value={settings.description}
              onChange={(e) =>
                setSettings((s) => ({ ...s, description: e.target.value }))
              }
              required
              rows={3}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Home Hero Headline</label>
            <input {...field("heroHeadline")} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Home Hero Subline</label>
            <textarea
              value={settings.heroSubline}
              onChange={(e) =>
                setSettings((s) => ({ ...s, heroSubline: e.target.value }))
              }
              required
              rows={3}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>GSTIN</label>
            <input {...field("gstin")} required className={inputClass} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Primary Phone</label>
              <input
                value={settings.phones[0] ?? ""}
                onChange={(e) =>
                  setSettings((s) => ({
                    ...s,
                    phones: [e.target.value, s.phones[1] ?? ""],
                  }))
                }
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Secondary Phone (optional)</label>
              <input
                value={settings.phones[1] ?? ""}
                onChange={(e) =>
                  setSettings((s) => ({
                    ...s,
                    phones: [s.phones[0] ?? "", e.target.value],
                  }))
                }
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Email Address</label>
            <input {...field("email")} type="email" required className={inputClass} />
          </div>

          <div>
            <label className={labelClass}>Address Line 1</label>
            <input
              value={settings.address.line1}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  address: { ...s.address, line1: e.target.value },
                }))
              }
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Address Line 2</label>
            <input
              value={settings.address.line2}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  address: { ...s.address, line2: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Address Line 3</label>
            <input
              value={settings.address.line3}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  address: { ...s.address, line3: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Structural Warranty (months)</label>
              <input
                type="number"
                value={settings.warrantyMonths}
                onChange={(e) =>
                  setSettings((s) => ({
                    ...s,
                    warrantyMonths: Number(e.target.value),
                  }))
                }
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Deployment Time (days)</label>
              <input
                type="number"
                value={settings.deploymentDays}
                onChange={(e) =>
                  setSettings((s) => ({
                    ...s,
                    deploymentDays: Number(e.target.value),
                  }))
                }
                required
                className={inputClass}
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="font-bold text-slate-900">Social &amp; Business Profiles</h3>
            <p className="mt-1 text-sm text-slate-500">
              Shown on the Contact page and in the footer. Leave empty to hide.
            </p>

            <div className="mt-4 space-y-3">
              {settings.socialLinks.map((link, index) => (
                <div key={index} className="flex items-start gap-2">
                  <select
                    value={link.platform}
                    onChange={(e) =>
                      updateSocialLink(index, {
                        platform: e.target.value as SocialPlatform,
                      })
                    }
                    className={cn(inputClass, "w-36 shrink-0")}
                  >
                    {SOCIAL_PLATFORMS.map((platform) => (
                      <option key={platform.key} value={platform.key}>
                        {platform.label}
                      </option>
                    ))}
                  </select>
                  {link.platform === "other" ? (
                    <input
                      value={link.label}
                      onChange={(e) => updateSocialLink(index, { label: e.target.value })}
                      placeholder="Label"
                      className={cn(inputClass, "w-28 shrink-0")}
                    />
                  ) : null}
                  <input
                    value={link.url}
                    onChange={(e) => updateSocialLink(index, { url: e.target.value })}
                    type="url"
                    placeholder="https://..."
                    className={cn(inputClass, "flex-1")}
                  />
                  <button
                    type="button"
                    onClick={() => removeSocialLink(index)}
                    className="mt-2.5 shrink-0 text-slate-400 hover:text-red-600"
                    aria-label="Remove link"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addSocialLink}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Link
            </button>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700 disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save Changes"}
          </button>
          {saved ? (
            <p className="text-sm font-medium text-green-700">Saved.</p>
          ) : null}
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold text-slate-900">Site Images</h2>
          <p className="mt-1 text-sm text-slate-500">
            Replace the photos used in these sections of the public site.
          </p>

          <div className="mt-6 space-y-6">
            {SITE_IMAGE_SLOTS.map(({ key, label }) => (
              <div key={key} className="flex items-center gap-4">
                <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                  {images[key] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={images[key]}
                      alt={label}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">{label}</p>
                  <label className="mt-1.5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                    {uploadingSlot === key ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    Replace Photo
                    <input
                      ref={(el) => {
                        fileInputs.current[key] = el;
                      }}
                      type="file"
                      accept="image/*"
                      disabled={uploadingSlot !== null}
                      onChange={(e) => handleImageUpload(key, e)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
