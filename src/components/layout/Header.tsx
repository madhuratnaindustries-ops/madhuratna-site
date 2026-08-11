"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Factory, Menu, Phone, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { navLinks } from "@/data/nav";
import { primaryPhoneHref } from "@/lib/firebase/settings";
import type { SiteSettings } from "@/lib/firebase/types";
import { cn } from "@/lib/utils";

export function Header({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur">
      <div className="border-b border-slate-100">
        <Container className="flex h-16 items-center justify-between lg:h-[72px]">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 text-white shadow-sm shadow-orange-600/30">
              <Factory className="h-5 w-5" />
            </span>
            <span className="flex h-9 flex-col justify-center leading-none">
              <span className="font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Madhu Ratna
              </span>
              <span className="text-[11px] font-semibold tracking-[0.2em] text-orange-600 uppercase">
                Industries
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    active ? "text-orange-600" : "text-slate-600 hover:text-slate-900",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button href="/contact" className="px-5 py-2.5">
              Request a Quote
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </Container>
      </div>

      {open ? (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-3 border-t border-slate-100 pt-4">
              <a
                href={primaryPhoneHref(settings)}
                className="flex items-center gap-2 text-sm font-semibold text-slate-700"
              >
                <Phone className="h-4 w-4" />
                {settings.phones[0]}
              </a>
              <Button href="/contact" className="w-full">
                Request a Quote
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
