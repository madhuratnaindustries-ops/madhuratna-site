"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { LayoutGrid, LogOut, MessageSquareText, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/firebase/auth";

const links = [
  { href: "/admin", label: "Projects", icon: LayoutGrid },
  { href: "/admin/quotations", label: "Quotations", icon: MessageSquareText },
  { href: "/admin/settings", label: "Site Settings", icon: Settings },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    if (!auth) return;
    await signOut(auth);
    router.replace("/admin/login");
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-8">
          <span className="text-sm font-bold tracking-wide text-slate-900 uppercase">
            Admin Panel
          </span>
          <nav className="flex items-center gap-1">
            {links.map((link) => {
              const active =
                link.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                    active
                      ? "bg-orange-600 text-white"
                      : "text-slate-600 hover:bg-slate-100",
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100"
        >
          <LogOut className="h-4 w-4" />
          Log Out
        </button>
      </div>
    </header>
  );
}
