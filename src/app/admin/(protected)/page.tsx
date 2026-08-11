"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ImagePlus, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  addProjectImage,
  createProject,
  deleteProject,
  getProjects,
} from "@/lib/firebase/projects";
import type { ProjectWithImages } from "@/lib/firebase/types";
import { compressImageFromUrl } from "@/lib/image";
import { revalidateSite } from "@/lib/actions/revalidate";
import { demoProjects } from "./seed-data";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectWithImages[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [seedProgress, setSeedProgress] = useState("");

  async function refresh() {
    setLoading(true);
    setProjects(await getProjects());
    setLoading(false);
  }

  useEffect(() => {
    (async () => {
      setProjects(await getProjects());
      setLoading(false);
    })();
  }, []);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await deleteProject(id);
      await refresh();
      await revalidateSite();
    } finally {
      setDeletingId(null);
    }
  }

  async function handleSeed() {
    setSeeding(true);
    try {
      for (const demo of demoProjects) {
        setSeedProgress(`Creating "${demo.title}"…`);
        const { gallery, ...meta } = demo;
        const id = await createProject(meta);

        for (let i = 0; i < gallery.length; i++) {
          setSeedProgress(`"${demo.title}" — image ${i + 1}/${gallery.length}…`);
          const dataUrl = await compressImageFromUrl(gallery[i]);
          await addProjectImage(id, dataUrl);
        }
      }
      await refresh();
      await revalidateSite();
    } catch {
      alert(
        "Seeding failed partway through — this can happen if the demo images couldn't be loaded due to CORS. Projects created so far were kept.",
      );
      await refresh();
      await revalidateSite();
    } finally {
      setSeeding(false);
      setSeedProgress("");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
        <Link
          href="/admin/new"
          className="flex items-center gap-2 rounded-full bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
        >
          <Plus className="h-4 w-4" />
          Add New Project
        </Link>
      </div>

      {loading ? (
        <p className="mt-10 text-sm text-slate-500">Loading projects…</p>
      ) : projects.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">
            No projects yet. Add your first project, or import the 3 demo
            projects that used to be hardcoded on the site.
          </p>
          <button
            type="button"
            onClick={handleSeed}
            disabled={seeding}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
          >
            {seeding ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ImagePlus className="h-4 w-4" />
            )}
            {seeding ? seedProgress || "Importing…" : "Import Demo Projects"}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.coverImage}
                alt={project.title}
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <p className="text-xs font-semibold text-orange-600 uppercase">
                  {project.category}
                </p>
                <h2 className="mt-1 font-bold text-slate-900">{project.title}</h2>
                <p className="mt-1 text-xs text-slate-500">
                  {project.gallery.length} photo
                  {project.gallery.length === 1 ? "" : "s"}
                </p>

                <div className="mt-4 flex gap-2">
                  <Link
                    href={`/admin/${project.id}/edit`}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(project.id, project.title)}
                    disabled={deletingId === project.id}
                    className="flex items-center justify-center gap-1.5 rounded-full border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
