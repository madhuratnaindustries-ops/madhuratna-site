import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { getSiteImage } from "@/lib/firebase/site-images";

export const metadata: Metadata = {
  title: "Warehousing Leasing",
  description:
    "Flexible, long-term industrial steel warehouse leasing models from Madhu Ratna Industries, with build-to-suit rentals and buy-back options.",
  alternates: { canonical: "/warehousing-leasing" },
};

const leaseHighlights = [
  "Flexible long-term lease frameworks tailored to your operational scale.",
  "Build-to-suit industrial warehouse rentals engineered to your specification.",
  "Full structural maintenance warranties throughout the lease term.",
  "Transparent buy-back and residual value options at lease end.",
];

export default async function WarehousingLeasingPage() {
  const image = await getSiteImage("home-warehousing");

  return (
    <>
      <PageHero
        eyebrow="Warehousing Leasing"
        title="Flexible Asset & Capital Management"
        description="Madhu Ratna Industries empowers logistics operators, manufacturers, and industrial clients with flexible, long-term industrial steel warehouse leasing models."
      />

      <section className="py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal
            direction="left"
            className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl"
          >
            <Image
              src={image}
              alt="Industrial warehouse loading docks"
              fill
              unoptimized
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <SectionHeading
              eyebrow="Leasing Services"
              title="Immediate Access to High-Grade Structural Space"
            />
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              Clients gain access to immediate, high-grade structural space
              without tying up capital in core civil assets &mdash; backed by
              structural warranties and full maintenance commitments.
            </p>

            <ul className="mt-8 space-y-4">
              {leaseHighlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                  <span className="text-sm leading-relaxed text-slate-700 sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button href="/contact">Discuss a Leasing Plan</Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
