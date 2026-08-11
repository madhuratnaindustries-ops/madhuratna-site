"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Timer } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import type { SiteSettings } from "@/lib/firebase/types";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function Hero({
  settings: company,
  image,
}: {
  settings: SiteSettings;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt="Pre-engineered steel building under construction"
          fill
          priority
          unoptimized
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/50" />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 85%)",
          }}
        />
      </div>

      <Container className="relative py-28 lg:py-36">
        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-orange-400 uppercase"
        >
          {company.tagline} &mdash; Industrial Steel Infrastructure Partner
        </motion.p>

        <motion.h1
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl font-display text-4xl font-bold text-balance text-white sm:text-5xl lg:text-6xl"
        >
          {company.heroHeadline}
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300"
        >
          {company.heroSubline}
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button href="/contact">
            Request a Quote
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/capabilities" variant="ghost">
            Explore Capabilities
          </Button>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid max-w-xl grid-cols-2 gap-6 border-t border-white/10 pt-8"
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-orange-500" />
            <div>
              <p className="font-display text-2xl font-bold text-white">
                <Counter value={company.warrantyMonths} /> Months
              </p>
              <p className="text-sm text-slate-400">Structural Warranty</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Timer className="h-8 w-8 text-orange-500" />
            <div>
              <p className="font-display text-2xl font-bold text-white">
                <Counter value={company.deploymentDays} /> Days
              </p>
              <p className="text-sm text-slate-400">Rapid Deployment</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
