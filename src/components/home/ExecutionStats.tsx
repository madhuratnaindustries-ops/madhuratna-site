import { CheckCircle2, ShieldCheck, Timer } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { executionGuarantees } from "@/data/capabilities";
import type { SiteSettings } from "@/lib/firebase/types";

export function ExecutionStats({ settings: company }: { settings: SiteSettings }) {
  return (
    <section className="bg-white py-24">
      <Container className="grid items-stretch gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal direction="left" className="h-full">
          <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-950 p-8 shadow-2xl">
            <div
              className="absolute inset-0 opacity-[0.15]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
                maskImage: "linear-gradient(to bottom, black, transparent 90%)",
              }}
            />
            <div className="absolute top-0 right-0 h-56 w-56 rounded-full bg-orange-600/15 blur-3xl" />

            <div className="relative flex flex-1 flex-col gap-8">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <p className="mt-5 font-display text-5xl font-extrabold text-amber-400">
                  <Counter value={company.warrantyMonths} suffix=" Mo." />
                </p>
                <p className="mt-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">
                  Structural Workmanship Warranty
                </p>
              </div>

              <div className="h-px bg-white/10" />

              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                  <Timer className="h-6 w-6" />
                </div>
                <p className="mt-5 font-display text-5xl font-extrabold text-white">
                  <Counter value={company.deploymentDays} suffix=" Days" />
                </p>
                <p className="mt-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">
                  Rapid Turnkey Deployment
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.1}>
          <h2 className="font-display text-3xl font-bold text-balance text-slate-900 sm:text-4xl">
            Uncompromising Operational Standards
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Our standardized engineering, off-site shop fabrication, and
            rigorous quality controls ensure swift, error-free project
            execution.
          </p>

          <ul className="mt-8 space-y-4">
            {executionGuarantees.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                <span className="text-sm leading-relaxed text-slate-700 sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
