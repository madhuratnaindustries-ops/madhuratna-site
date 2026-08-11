"use client";

import { motion } from "framer-motion";
import { Award, Clock, Handshake, LayoutGrid } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { whyPartner } from "@/data/capabilities";
import type { SiteSettings } from "@/lib/firebase/types";

const icons = [Handshake, Clock, LayoutGrid, Award];

export function WhyPartner({ settings: company }: { settings: SiteSettings }) {
  return (
    <section className="bg-white py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Our Advantage"
            title={`Why Partner With ${company.name}`}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {whyPartner.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-sm ring-1 ring-slate-100 transition-shadow hover:shadow-xl"
              >
                <span className="absolute top-4 right-5 font-display text-5xl font-extrabold text-slate-100 transition-colors group-hover:text-orange-50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-colors duration-300 group-hover:bg-orange-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
