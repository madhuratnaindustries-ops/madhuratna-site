import { CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { structuralSheeting, thermalInsulation } from "@/data/materials";

const groups = [
  { ...structuralSheeting, icon: Layers },
  { ...thermalInsulation, icon: ShieldCheck },
];

export function MaterialsSolutions() {
  return (
    <section className="bg-slate-50 py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Material Supply"
            title="Sheeting, Cladding & Insulation Solutions"
            description="An authorized supply ecosystem of high-tensile sheeting, cladding, and thermal/acoustic insulation for industrial-grade building envelopes."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {groups.map((group, index) => (
            <Reveal
              key={group.title}
              delay={index * 0.1}
              className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-600 text-white">
                <group.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                {group.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {group.items.slice(0, 3).map((item) => (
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
  );
}
