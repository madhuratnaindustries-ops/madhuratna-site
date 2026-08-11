import type { Metadata } from "next";
import { FileBadge2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { emailHref, getSiteSettings, whatsappHref } from "@/lib/firebase/settings";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Madhu Ratna Industries for PEB, structural fabrication, material supply, or warehousing leasing enquiries in Nagpur, Maharashtra.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const company = await getSiteSettings();

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Discuss Your Next Project"
        description="Reach out for PEB engineering, structural fabrication, material supply, or warehousing leasing enquiries — our team responds promptly."
      />

      <section className="py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal direction="left">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Company Information
            </h2>

            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Principal Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {company.address.full}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Phone Numbers
                  </p>
                  <div className="mt-1 flex flex-col text-sm text-slate-600">
                    {company.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s/g, "")}`}
                        className="hover:text-orange-600"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Email Address
                  </p>
                  <a
                    href={emailHref(company)}
                    className="mt-1 block text-sm text-slate-600 hover:text-orange-600"
                  >
                    {company.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <FileBadge2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">GSTIN</p>
                  <p className="mt-1 text-sm text-slate-600">
                    {company.gstin}
                  </p>
                </div>
              </li>
            </ul>

            <a
              href={whatsappHref(company)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-green-600/20 transition-all hover:-translate-y-0.5 hover:bg-green-700"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>

            <SocialLinks
              links={company.socialLinks}
              className="mt-6"
            />
          </Reveal>

          <Reveal
            direction="right"
            delay={0.1}
            className="rounded-3xl border border-slate-100 bg-slate-50 p-8 shadow-sm"
          >
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Request a Quotation
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Fill in the form below and our team will get back to you with a
              quotation shortly.
            </p>
            <div className="mt-6">
              <ContactForm phone={company.phones[0]} />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
