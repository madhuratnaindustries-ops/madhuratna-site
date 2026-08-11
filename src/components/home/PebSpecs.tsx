import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { pebSpecs } from "@/data/capabilities";

export function PebSpecs() {
  return (
    <section className="bg-white py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal direction="left">
          <p className="mb-3 inline-block border-l-4 border-orange-600 pl-3 text-sm font-semibold tracking-wide text-orange-600 uppercase">
            Product Focus
          </p>
          <h2 className="font-display text-3xl font-bold text-balance text-slate-900 sm:text-4xl">
            Pre-Engineered Buildings (PEB)
          </h2>

          <ul className="mt-8 space-y-7">
            {pebSpecs.map((spec) => (
              <li key={spec.title} className="flex gap-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-600">
                  <Check className="h-4 w-4" />
                </span>
                <p className="text-base leading-relaxed text-slate-600">
                  <span className="font-semibold text-slate-900">
                    {spec.title}:
                  </span>{" "}
                  {spec.description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal
          direction="right"
          delay={0.1}
          className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1527335988388-b40ee248d80c?q=80&w=1400&auto=format&fit=crop"
              alt="Pre-engineered steel building frame structure"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
