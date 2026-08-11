"use client";

import { motion } from "framer-motion";
import { Factory, HardHat, PackageCheck, Ruler } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { deliveryRoadmap } from "@/data/capabilities";

const icons = [Ruler, PackageCheck, Factory, HardHat];

export function DeliveryRoadmap() {
  return (
    <section className="bg-slate-50 py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How We Deliver"
            title="Turnkey Project Delivery Roadmap"
            align="center"
          />
        </Reveal>

        <div className="relative mt-24 grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {deliveryRoadmap.map((step, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col items-center rounded-2xl border border-slate-100 bg-white pt-10 pb-8 text-center shadow-sm ring-1 ring-slate-100 transition-shadow hover:shadow-xl"
              >
                <div className="absolute -top-6 left-1/2 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-orange-600 font-display text-lg font-bold text-white shadow-lg shadow-orange-600/30 ring-4 ring-slate-50 transition-transform duration-300 group-hover:scale-110">
                  {step.step}
                </div>

                <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-colors duration-300 group-hover:bg-orange-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-5 px-4 font-display text-lg font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 px-5 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
