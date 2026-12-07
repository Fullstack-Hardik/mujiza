import type { Metadata } from "next";
import { Instrument_Sans, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { MUJIZA_BRAND } from "@/lib/mujiza-data";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-display",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-body",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mujizadesigns.ae"),
  title: {
    default: "MUJIZA — Civil & Mechanical Engineering Designs | UAE & India",
    template: "%s | MUJIZA Engineering Designs",
  },
  description:
    "Mu'jiza Engineering Designs delivers civil, structural, BIM/MEP, and mechanical & manufacturing engineering powered by a UAE front-end and India engineering back-end.",
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: MUJIZA_BRAND.name,
    title: "MUJIZA — Civil & Mechanical Engineering Designs | UAE & India",
    description:
      "The Art of Building Wonders — Consult, Plan, Design, Execute. UAE Front-End client coordination paired with India Engineering & Manufacturing Excellence.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MUJIZA — Civil & Mechanical Engineering Designs",
    description: "Powering UAE Projects with Smart Design from India.",
  },
  robots: { index: true, follow: true },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EngineeringFirm",
  name: MUJIZA_BRAND.name,
  alternateName: MUJIZA_BRAND.arabicName,
  url: MUJIZA_BRAND.contact.website,
  email: MUJIZA_BRAND.contact.primaryEmail,
  telephone: MUJIZA_BRAND.contact.phoneRaw,
  areaServed: ["United Arab Emirates", "India"],
  sameAs: [MUJIZA_BRAND.contact.instagramUrl, MUJIZA_BRAND.contact.linkedinUrl],
  description:
    "Civil, structural, BIM/MEP, and mechanical engineering design consultancy with UAE front-end project delivery and India engineering & manufacturing back-end.",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: MUJIZA_BRAND.name,
  url: MUJIZA_BRAND.contact.website,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`scroll-smooth antialiased ${spaceGrotesk.variable} ${instrumentSans.variable} ${spaceMono.variable}`}
    >
      <body
        className="min-h-screen flex flex-col bg-[#080808] text-[#F8F9FA] selection:bg-[#C9A66B] selection:text-[#080808] overflow-x-hidden"
        style={{ fontFamily: "var(--font-body), sans-serif" }}
      >
        {[organizationSchema, websiteSchema].map((schema) => (
          <script
            key={schema["@type"]}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        {children}
      </body>
    </html>
  );
}
