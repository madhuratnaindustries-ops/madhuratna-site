import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { emailHref } from "@/lib/firebase/settings";
import type { SiteSettings } from "@/lib/firebase/types";

export function ContactCta({ settings: company }: { settings: SiteSettings }) {
  return (
    <section className="bg-orange-600 py-20">
      <Reveal>
        <Container className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold text-balance text-white sm:text-4xl">
              Ready to build your next industrial facility?
            </h2>
            <p className="mt-3 max-w-xl text-base text-orange-50">
              Talk to our engineering team about PEB structures, material
              supply, or warehouse leasing tailored to your project.
            </p>

            <div className="mt-6 flex flex-col gap-3 text-sm font-medium text-orange-50 sm:flex-row sm:gap-8">
              <a
                href={`tel:${company.phones[0].replace(/\s/g, "")}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Phone className="h-4 w-4" /> {company.phones[0]}
              </a>
              <a href={emailHref(company)} className="flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4" /> {company.email}
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> Nagpur, Maharashtra
              </span>
            </div>
          </div>

          <Button href="/contact" variant="secondary" className="shrink-0">
            Request a Quote
          </Button>
        </Container>
      </Reveal>
    </section>
  );
}
