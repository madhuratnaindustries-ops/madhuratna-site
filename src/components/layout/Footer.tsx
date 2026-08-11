import Link from "next/link";
import { Factory, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navLinks } from "@/data/nav";
import { emailHref } from "@/lib/firebase/settings";
import type { SiteSettings } from "@/lib/firebase/types";

export function Footer({ settings: company }: { settings: SiteSettings }) {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

      <Container className="grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <span className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 text-white shadow-sm shadow-orange-600/30">
              <Factory className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-bold text-white">
              Madhu Ratna <span className="text-orange-500">Industries</span>
            </span>
          </span>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            {company.description}
          </p>
          <p className="mt-6 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs tracking-wide text-slate-400 uppercase">
            GSTIN: {company.gstin}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-wide text-white uppercase">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center text-sm text-slate-400 transition-colors hover:text-orange-400"
                >
                  <span className="mr-0 h-px w-0 bg-orange-400 transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-wide text-white uppercase">
            Get in Touch
          </h3>
          <ul className="mt-4 space-y-4 text-sm text-slate-400">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
              <span>{company.address.full}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
              <span className="flex flex-col">
                {company.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="transition-colors hover:text-orange-400"
                  >
                    {phone}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
              <a href={emailHref(company)} className="transition-colors hover:text-orange-400">
                {company.email}
              </a>
            </li>
          </ul>

          <SocialLinks
            links={company.socialLinks}
            variant="dark"
            className="mt-6"
          />
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p>Your Trusted Industrial Steel & PEB Infrastructure Partner</p>
        </Container>
      </div>
    </footer>
  );
}
