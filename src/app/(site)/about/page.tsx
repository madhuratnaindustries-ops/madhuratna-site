import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone, Mail, FileBadge2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/layout/PageHero";
import { whyPartner } from "@/data/capabilities";
import { emailHref, getSiteSettings } from "@/lib/firebase/settings";
import { getSiteImage } from "@/lib/firebase/site-images";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Madhu Ratna Industries, a Nagpur-based turnkey PEB, structural fabrication, and industrial warehousing partner.",
};

export default async function AboutPage() {
  const [company, storyImage] = await Promise.all([
    getSiteSettings(),
    getSiteImage("about-story"),
  ]);

  const corporateDetails = [
    {
      icon: FileBadge2,
      label: "GSTIN",
      value: <p className="mt-1 text-sm text-slate-600">{company.gstin}</p>,
    },
    {
      icon: Phone,
      label: "Phone Numbers",
      value: (
        <p className="mt-1 text-sm text-slate-600">
          {company.phones.join(" / ")}
        </p>
      ),
    },
    {
      icon: Mail,
      label: "Email Address",
      value: (
        <a
          href={emailHref(company)}
          className="mt-1 block text-sm text-slate-600 hover:text-orange-600"
        >
          {company.email}
        </a>
      ),
    },
    {
      icon: MapPin,
      label: "Principal Address",
      value: (
        <p className="mt-1 text-sm text-slate-600">{company.address.full}</p>
      ),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Your Trusted Industrial Steel & PEB Infrastructure Partner"
        description="Madhu Ratna Industries empowers industrial growth across India with state-of-the-art structural steel fabrication, high-precision PEB engineering, premium material supply, and flexible warehousing asset leasing models."
      />

      <section className="py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="left">
            <SectionHeading
              eyebrow="Our Story"
              title="Building India's Industrial Infrastructure"
            />
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              Headquartered in Nagpur, Maharashtra, Madhu Ratna Industries
              operates as a single-point turnkey partner for pre-engineered
              steel buildings, heavy structural fabrication, and premium
              cladding &amp; insulation material supply.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              From initial 3D structural frame analysis through shop
              fabrication, site logistics, and rapid erection, our
              standardized engineering workflows and rigorous quality
              controls deliver swift, error-free project execution &mdash;
              backed by a comprehensive 36-month structural workmanship
              warranty.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Beyond construction, we support logistics operators,
              manufacturers, and industrial clients with flexible
              warehousing leasing models that unlock high-grade structural
              space without tying up capital in core civil assets.
            </p>
          </Reveal>

          <Reveal
            direction="right"
            delay={0.1}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl"
          >
            <Image
              src={storyImage}
              alt="Steel fabrication workshop"
              fill
              unoptimized
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-slate-50 py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Advantage"
              title={`Why Partner With ${company.name}`}
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {whyPartner.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.08}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
              >
                <h3 className="font-display font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Corporate Details"
              title="Company Information"
            />
          </Reveal>
          <Reveal
            delay={0.1}
            className="mt-10 grid gap-6 rounded-3xl border border-slate-100 bg-slate-50 p-8 sm:grid-cols-2"
          >
            {corporateDetails.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-4">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {label}
                  </p>
                  {value}
                </div>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>
    </>
  );
}
