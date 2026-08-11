import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getProjects } from "@/lib/firebase/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore completed PEB, structural fabrication, and warehousing projects delivered by Madhu Ratna Industries across Nagpur and Maharashtra.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Projects We've Delivered"
        description="A showcase of turnkey PEB structures, fabrication work, and warehousing facilities delivered for our industrial clients."
      />

      <section className="py-24">
        <Container>
          {projects.length === 0 ? (
            <p className="text-center text-slate-500">
              Projects coming soon.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.08} className="h-full">
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
