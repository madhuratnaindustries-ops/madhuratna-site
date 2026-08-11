"use client";

import { use, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, Star, Trash2, Upload } from "lucide-react";
import {
  deleteProject,
  deleteProjectImage,
  getProjectById,
  getProjectImages,
  isSlugTaken,
  setCoverImage,
  updateProject,
  addProjectImage,
  type ProjectInput,
} from "@/lib/firebase/projects";
import type { ProjectImageRecord, ProjectRecord } from "@/lib/firebase/types";
import { compressImageFile } from "@/lib/image";
import { revalidateSite } from "@/lib/actions/revalidate";
import { ProjectForm } from "../../ProjectForm";

const MAX_GALLERY_IMAGES = 12;

export default function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [project, setProject] = useState<ProjectRecord | null>(null);
  const [images, setImages] = useState<ProjectImageRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const [busyImageId, setBusyImageId] = useState<string | null>(null);
  const [deletingProject, setDeletingProject] = useState(false);

  async function refreshImages() {
    setImages(await getProjectImages(id));
  }

  useEffect(() => {
    (async () => {
      const [proj] = await Promise.all([getProjectById(id), refreshImages()]);
      setProject(proj);
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleSubmit(values: ProjectInput) {
    if (values.slug !== project?.slug && (await isSlugTaken(values.slug, id))) {
      throw new Error("Slug already in use");
    }
    await updateProject(id, values);
    await revalidateSite();
    router.refresh();
    alert("Project details saved.");
  }

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    const remainingSlots = MAX_GALLERY_IMAGES - images.length;
    if (remainingSlots <= 0) {
      alert(`This project already has the maximum of ${MAX_GALLERY_IMAGES} photos.`);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    const filesToUpload = files.slice(0, remainingSlots);
    if (files.length > remainingSlots) {
      alert(
        `Only ${remainingSlots} more photo${remainingSlots === 1 ? "" : "s"} can be added (max ${MAX_GALLERY_IMAGES}). Uploading the first ${remainingSlots}.`,
      );
    }

    setUploading(true);
    try {
      for (let i = 0; i < filesToUpload.length; i++) {
        setUploadProgress(`Uploading ${i + 1} of ${filesToUpload.length}…`);
        const dataUrl = await compressImageFile(filesToUpload[i]);
        await addProjectImage(id, dataUrl);
      }
      await refreshImages();
      await revalidateSite();
    } catch {
      alert("Could not upload one of the selected images. Please try again.");
      await refreshImages();
    } finally {
      setUploading(false);
      setUploadProgress("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleDeleteImage(imageId: string) {
    if (!confirm("Remove this photo?")) return;
    setBusyImageId(imageId);
    try {
      await deleteProjectImage(id, imageId);
      await refreshImages();
      await revalidateSite();
    } finally {
      setBusyImageId(null);
    }
  }

  async function handleSetCover(imageId: string) {
    setBusyImageId(imageId);
    try {
      await setCoverImage(id, imageId);
      await refreshImages();
      await revalidateSite();
    } finally {
      setBusyImageId(null);
    }
  }

  async function handleDeleteProject() {
    if (!project) return;
    if (!confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
    setDeletingProject(true);
    await deleteProject(id);
    await revalidateSite();
    router.push("/admin");
  }

  if (loading) {
    return <p className="text-sm text-slate-500">Loading…</p>;
  }

  if (!project) {
    return (
      <div>
        <p className="text-sm text-slate-600">Project not found.</p>
        <Link href="/admin" className="mt-4 inline-block text-sm text-orange-600">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link
        href="/admin"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Projects
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Edit Project</h1>
        <button
          type="button"
          onClick={handleDeleteProject}
          disabled={deletingProject}
          className="flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
        >
          <Trash2 className="h-4 w-4" />
          Delete Project
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <ProjectForm
            initialValues={{
              slug: project.slug,
              title: project.title,
              category: project.category,
              location: project.location,
              year: project.year,
              area: project.area,
              summary: project.summary,
              description: project.description,
              highlights: project.highlights,
            }}
            onSubmit={handleSubmit}
            submitLabel="Save Changes"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">Gallery Images</h2>
              <p className="text-xs text-slate-400">
                {images.length} / {MAX_GALLERY_IMAGES} photos
              </p>
            </div>
            <label
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white ${
                uploading || images.length >= MAX_GALLERY_IMAGES
                  ? "cursor-not-allowed bg-orange-300"
                  : "cursor-pointer bg-orange-600 hover:bg-orange-700"
              }`}
            >
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              {uploading ? uploadProgress || "Uploading…" : "Upload Photos"}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                disabled={uploading || images.length >= MAX_GALLERY_IMAGES}
                className="hidden"
              />
            </label>
          </div>

          {images.length === 0 ? (
            <p className="mt-6 text-sm text-slate-500">
              No photos yet. Upload the first ones above (up to {MAX_GALLERY_IMAGES}{" "}
              at a time).
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-4">
              {images.map((image) => (
                <div
                  key={image.id}
                  className="group relative overflow-hidden rounded-xl border border-slate-200"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.dataUrl}
                    alt=""
                    className="aspect-[4/3] w-full object-cover"
                  />
                  {image.isCover ? (
                    <span className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-orange-600 px-2 py-1 text-[10px] font-bold text-white">
                      <Star className="h-3 w-3 fill-current" />
                      Cover
                    </span>
                  ) : null}
                  <div className="absolute inset-x-0 bottom-0 flex justify-center gap-1.5 bg-slate-950/60 p-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                    {!image.isCover ? (
                      <button
                        type="button"
                        onClick={() => handleSetCover(image.id)}
                        disabled={busyImageId === image.id}
                        className="rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-slate-800 hover:bg-white"
                      >
                        Set Cover
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => handleDeleteImage(image.id)}
                      disabled={busyImageId === image.id}
                      className="rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-red-600 hover:bg-white"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
