import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, CheckCircle2, MapPin, Ruler } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ImageGallery } from "@/components/projects/ImageGallery";
import { getProjectBySlug, getProjectSlugs } from "@/lib/firebase/projects";
import { getSiteSettings } from "@/lib/firebase/settings";
import { breadcrumbSchema } from "@/lib/seo/schema";

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, company] = await Promise.all([
    getProjectBySlug(slug),
    getSiteSettings(),
  ]);

  if (!project) {
    notFound();
  }

  const breadcrumbs = breadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: project.title, path: `/projects/${slug}` },
    ],
    company.domain,
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "linear-gradient(to bottom, black, transparent 90%)",
          }}
        />
        <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-orange-600/10 blur-3xl" />

        <Container className="relative">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition-colors hover:text-orange-400"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Projects
          </Link>

          <div className="mt-8">
            <span className="inline-block w-fit rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-orange-400 uppercase">
              {project.category}
            </span>
          </div>

          <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold text-balance text-white sm:text-5xl">
            {project.title}
          </h1>

          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-sm font-medium text-slate-300">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-orange-500" />
              {project.location}
            </span>
            <span className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-orange-500" />
              {project.year}
            </span>
            <span className="flex items-center gap-2">
              <Ruler className="h-4 w-4 text-orange-500" />
              {project.area}
            </span>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <Reveal direction="left">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Project Overview
            </h2>
            {project.description.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 text-base leading-relaxed text-slate-600"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal
            direction="right"
            delay={0.1}
            className="rounded-3xl border border-slate-100 bg-slate-50 p-8"
          >
            <h2 className="font-display text-xl font-bold text-slate-900">
              Project Highlights
            </h2>
            <ul className="mt-6 space-y-4">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                  <span className="text-sm leading-relaxed text-slate-700">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="bg-slate-50 py-24">
        <Container>
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Project Gallery
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Click any photo to view it full-size.
            </p>
          </Reveal>

          <div className="mt-8">
            <ImageGallery images={project.gallery} alt={project.title} />
          </div>
        </Container>
      </section>

      <section className="bg-orange-600 py-16">
        <Reveal>
          <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Have a similar project in mind?
              </h2>
              <p className="mt-2 max-w-xl text-orange-50">
                Talk to our engineering team about PEB structures,
                fabrication, or warehousing leasing for your next project.
              </p>
            </div>
            <Button href="/contact" variant="secondary" className="shrink-0">
              Request a Quote
            </Button>
          </Container>
        </Reveal>
      </section>
    </>
  );
}
