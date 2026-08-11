import type { Metadata } from "next";
import { CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { structuralSheeting, thermalInsulation } from "@/data/materials";

export const metadata: Metadata = {
  title: "Materials & Insulation Supply",
  description:
    "High-tensile Galvalume sheeting, color-coated cladding, Glasswool, XLPE and Rockwool insulation supply from Madhu Ratna Industries.",
  alternates: { canonical: "/materials" },
};

const groups = [
  { ...structuralSheeting, icon: Layers },
  { ...thermalInsulation, icon: ShieldCheck },
];

export default function MaterialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Material Supply"
        title="Material & Insulation Solutions"
        description="An authorized supply ecosystem of high-tensile sheeting, cladding, and thermal/acoustic insulation for industrial-grade building envelopes."
      />

      <section className="py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Product Catalog"
              title="Structural Sheeting, Profiles & Insulation"
            />
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {groups.map((group, index) => (
              <Reveal
                key={group.title}
                delay={index * 0.1}
                direction={index === 0 ? "left" : "right"}
                className="rounded-3xl border border-slate-100 bg-slate-50 p-8 transition-shadow hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-600 text-white">
                  <group.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                      <span className="text-sm leading-relaxed text-slate-700">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-orange-600 py-16">
        <Reveal>
          <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Need bulk sheeting or insulation supply for your project?
              </h2>
              <p className="mt-2 max-w-xl text-orange-50">
                Get IS-compliant, mill-certified material sourced directly for
                your build.
              </p>
            </div>
            <Button href="/contact" variant="secondary">
              Request a Quote
            </Button>
          </Container>
        </Reveal>
      </section>
    </>
  );
}
