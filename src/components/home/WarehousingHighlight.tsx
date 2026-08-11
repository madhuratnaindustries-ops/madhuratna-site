import Image from "next/image";
import { ArrowRight, CheckCircle2, Warehouse } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { SiteSettings } from "@/lib/firebase/types";

const highlights = [
  "Flexible long-term lease frameworks tailored to your operational scale.",
  "Build-to-suit rentals with full structural maintenance warranties.",
  "Transparent buy-back & residual value options at lease end.",
];

export function WarehousingHighlight({
  settings: company,
  image,
}: {
  settings: SiteSettings;
  image: string;
}) {
  return (
    <section className="bg-slate-950 py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal
          direction="left"
          className="relative order-2 aspect-[4/3] lg:order-1"
        >
          <div className="relative h-full w-full overflow-hidden rounded-3xl shadow-2xl">
            <Image
              src={image}
              alt="Modern industrial warehouse storage racking aisle"
              fill
              unoptimized
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/90 p-5 shadow-xl backdrop-blur sm:right-auto sm:min-w-[280px]">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-600 text-white">
              <Warehouse className="h-6 w-6" />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-white">
                {company.warrantyMonths}-Month Warranty
              </p>
              <p className="text-xs text-slate-400">
                On every leased structural asset
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.1} className="order-1 lg:order-2">
          <p className="mb-3 inline-block border-l-4 border-orange-500 pl-3 text-sm font-semibold tracking-wide text-orange-400 uppercase">
            Flexible Asset & Capital Management
          </p>
          <h2 className="font-display text-3xl font-bold text-balance text-white sm:text-4xl">
            Warehousing Leasing Services
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            Madhu Ratna Industries empowers logistics operators,
            manufacturers, and industrial clients with immediate access to
            high-grade structural space &mdash; without tying up capital in
            core civil assets.
          </p>

          <ul className="mt-7 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                <span className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <Button href="/warehousing-leasing" variant="primary" className="group">
              Explore Leasing Options
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
