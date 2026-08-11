import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { pebFeatures } from "@/data/capabilities";

export function PebHighlight() {
  return (
    <section className="bg-slate-50 py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal direction="left">
          <p className="mb-3 inline-block border-l-4 border-orange-600 pl-3 text-sm font-semibold tracking-wide text-orange-600 uppercase">
            Structural Excellence
          </p>
          <h2 className="font-display text-3xl font-bold text-balance text-slate-900 sm:text-4xl">
            Turnkey PEB & Structural Excellence
          </h2>

          <ul className="mt-8 space-y-6">
            {pebFeatures.map((feature) => (
              <li key={feature.title} className="flex gap-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                <div>
                  <p className="font-semibold text-slate-900">
                    {feature.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal
          direction="right"
          delay={0.1}
          className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl"
        >
          <Image
            src="https://images.unsplash.com/photo-1758789667762-56175fe4601c?q=80&w=1600&auto=format&fit=crop"
            alt="Pre-engineered steel building facility"
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </Reveal>
      </Container>
    </section>
  );
}
