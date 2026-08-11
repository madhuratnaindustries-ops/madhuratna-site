import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/firebase/settings";
import { organizationSchema } from "@/lib/seo/schema";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export async function generateMetadata(): Promise<Metadata> {
  const company = await getSiteSettings();

  return {
    metadataBase: new URL(`https://${company.domain}`),
    title: {
      default: `${company.name} | Turnkey PEB & Industrial Steel Solutions`,
      template: `%s | ${company.name}`,
    },
    description: company.description,
    keywords: [
      "Pre-Engineered Steel Buildings",
      "PEB manufacturer Nagpur",
      "industrial sheds",
      "steel fabrication",
      "Galvalume sheeting",
      "warehousing leasing",
    ],
    openGraph: {
      title: `${company.name} | Turnkey PEB & Industrial Steel Solutions`,
      description: company.description,
      siteName: company.name,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${company.name} | Turnkey PEB & Industrial Steel Solutions`,
      description: company.description,
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const company = await getSiteSettings();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema(company)),
          }}
        />
        {children}
      </body>
    </html>
  );
}
