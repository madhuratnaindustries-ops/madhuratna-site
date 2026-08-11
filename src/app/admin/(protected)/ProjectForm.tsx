"use client";

import { useState } from "react";
import type { ProjectInput } from "@/lib/firebase/projects";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const emptyValues: ProjectInput = {
  slug: "",
  title: "",
  category: "",
  location: "",
  year: "",
  area: "",
  summary: "",
  description: [],
  highlights: [],
};

export function ProjectForm({
  initialValues,
  onSubmit,
  submitLabel = "Save",
}: {
  initialValues?: ProjectInput;
  onSubmit: (values: ProjectInput) => Promise<void>;
  submitLabel?: string;
}) {
  const [values, setValues] = useState<ProjectInput>(initialValues ?? emptyValues);
  const [descriptionText, setDescriptionText] = useState(
    (initialValues?.description ?? []).join("\n"),
  );
  const [highlightsText, setHighlightsText] = useState(
    (initialValues?.highlights ?? []).join("\n"),
  );
  const [slugTouched, setSlugTouched] = useState(Boolean(initialValues?.slug));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function field(name: keyof ProjectInput) {
    return {
      value: values[name] as string,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setValues((v) => ({ ...v, [name]: e.target.value })),
    };
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    const payload: ProjectInput = {
      ...values,
      slug: slugify(values.slug),
      description: descriptionText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      highlights: highlightsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    };

    if (!payload.slug) {
      setError("Slug is required.");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(payload);
    } catch {
      setError("Something went wrong while saving. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100";
  const labelClass = "mb-1.5 block text-sm font-semibold text-slate-800";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className={labelClass}>Title</label>
        <input
          {...field("title")}
          required
          className={inputClass}
          onChange={(e) => {
            const title = e.target.value;
            setValues((v) => ({
              ...v,
              title,
              slug: slugTouched ? v.slug : slugify(title),
            }));
          }}
        />
      </div>

      <div>
        <label className={labelClass}>Slug (used in the URL)</label>
        <input
          {...field("slug")}
          required
          className={inputClass}
          onChange={(e) => {
            setSlugTouched(true);
            setValues((v) => ({ ...v, slug: e.target.value }));
          }}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Category</label>
          <input {...field("category")} required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Location</label>
          <input {...field("location")} required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Year</label>
          <input {...field("year")} required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Area / Scope</label>
          <input {...field("area")} required className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Summary</label>
        <textarea
          value={values.summary}
          onChange={(e) => setValues((v) => ({ ...v, summary: e.target.value }))}
          required
          rows={3}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Description (one paragraph per line)</label>
        <textarea
          value={descriptionText}
          onChange={(e) => setDescriptionText(e.target.value)}
          rows={5}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Highlights (one per line)</label>
        <textarea
          value={highlightsText}
          onChange={(e) => setHighlightsText(e.target.value)}
          rows={4}
          className={inputClass}
        />
      </div>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-full bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700 disabled:opacity-60"
      >
        {submitting ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
