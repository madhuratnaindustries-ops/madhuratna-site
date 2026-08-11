import { AuthProvider } from "./AuthProvider";

// The whole admin section is a client-auth-gated panel with no public,
// cacheable content — never prerender it at build time.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-100">{children}</div>
    </AuthProvider>
  );
}
