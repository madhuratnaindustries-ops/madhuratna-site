import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Images, MapPin } from "lucide-react";
import type { ProjectWithImages } from "@/lib/firebase/types";

export function ProjectCard({ project }: { project: ProjectWithImages }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm ring-1 ring-slate-100 transition-all hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          unoptimized
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/0 to-transparent" />

        <span className="absolute top-4 left-4 inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tracking-wide text-slate-900 uppercase backdrop-blur">
          {project.category}
        </span>

        <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          <Images className="h-3.5 w-3.5" />
          {project.gallery.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="line-clamp-2 font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-orange-600">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {project.summary}
        </p>

        <div className="mt-auto flex items-center gap-4 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
          <span className="flex min-w-0 items-center gap-1.5 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-600" />
            <span className="truncate">{project.location}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
            <CalendarDays className="h-3.5 w-3.5 text-orange-600" />
            {project.year}
          </span>
        </div>
      </div>
    </Link>
  );
}
