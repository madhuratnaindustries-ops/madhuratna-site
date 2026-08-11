"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { createProject, isSlugTaken, type ProjectInput } from "@/lib/firebase/projects";
import { revalidateSite } from "@/lib/actions/revalidate";
import { ProjectForm } from "../ProjectForm";

export default function NewProjectPage() {
  const router = useRouter();

  async function handleSubmit(values: ProjectInput) {
    if (await isSlugTaken(values.slug)) {
      throw new Error("Slug already in use");
    }
    const id = await createProject(values);
    await revalidateSite();
    router.push(`/admin/${id}/edit`);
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

      <h1 className="mt-4 text-2xl font-bold text-slate-900">Add New Project</h1>
      <p className="mt-1 text-sm text-slate-500">
        Save the details first — you&apos;ll be able to upload gallery photos on
        the next screen.
      </p>

      <div className="mt-8 max-w-2xl rounded-2xl border border-slate-200 bg-white p-6">
        <ProjectForm onSubmit={handleSubmit} submitLabel="Save & Continue" />
      </div>
    </div>
  );
}
