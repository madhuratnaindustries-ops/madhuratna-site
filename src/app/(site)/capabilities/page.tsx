import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/layout/PageHero";
import { DeliveryRoadmap } from "@/components/home/DeliveryRoadmap";
import { capabilities, pebSpecs } from "@/data/capabilities";
import { engineeringStandards } from "@/data/materials";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Explore Madhu Ratna Industries' core capabilities: PEB & heavy steel sheds, custom metal fabrication, sheeting & insulation supply, and warehousing leasing.",
  alternates: { canonical: "/capabilities" },
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Core Capability Portfolio"
        description="A fully integrated ecosystem spanning design, fabrication, material supply, and industrial real estate leasing."
      />

      <section className="py-24">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map(({ slug, title, icon: Icon, summary }, index) => (
            <Reveal
              key={slug}
              delay={index * 0.08}
              className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm ring-1 ring-slate-100 transition-shadow hover:shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-colors duration-300 group-hover:bg-orange-600 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {summary}
              </p>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="bg-slate-50 py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Product Focus"
              title="Pre-Engineered Buildings (PEB)"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {pebSpecs.map((spec, index) => (
              <Reveal
                key={spec.title}
                delay={index * 0.08}
                className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                <div>
                  <p className="font-semibold text-slate-900">{spec.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {spec.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Compliance"
              title="Engineering Standards & Compliance"
              description="Every structural component is engineered and manufactured to strict Bureau of Indian Standards (BIS) specifications."
            />
          </Reveal>

          <Reveal
            delay={0.1}
            className="mt-10 overflow-x-auto rounded-2xl border border-slate-100 shadow-sm"
          >
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-950 text-white">
                <tr>
                  <th className="px-6 py-4 font-semibold">
                    Structural Component
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Material & Engineering Specification
                  </th>
                  <th className="px-6 py-4 font-semibold">IS Code</th>
                </tr>
              </thead>
              <tbody>
                {engineeringStandards.map((row, index) => (
                  <tr
                    key={row.component}
                    className={
                      "transition-colors hover:bg-orange-50/60 " +
                      (index % 2 === 0 ? "bg-white" : "bg-slate-50")
                    }
                  >
                    <td className="px-6 py-4 font-semibold whitespace-nowrap text-slate-900">
                      {row.component}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{row.spec}</td>
                    <td className="px-6 py-4 font-medium whitespace-nowrap text-orange-600">
                      {row.code}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Container>
      </section>

      <DeliveryRoadmap />
    </>
  );
}
