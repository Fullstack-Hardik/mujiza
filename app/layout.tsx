import type { Metadata } from "next";
import { Changa_One, PT_Sans, Ubuntu } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-data";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-ubuntu",
});

const ptSans = PT_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-pt-sans",
});

const changaOne = Changa_One({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-changa-one",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Mu'jiza Engineering Designs — The Art of Building Wonders",
    template: "%s | Mu'jiza Engineering Designs",
  },
  description:
    "Multidisciplinary engineering and design consultancy bridging UAE front-end delivery with India engineering excellence. Civil, Structural, MEP, BIM & Mechanical Design.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "Mu'jiza Engineering Designs — The Art of Building Wonders",
    description:
      "Consult • Plan • Design • Execute. Civil, Structural, Architectural, 3D/4D BIM, MEP & Mechanical engineering across UAE and India.",
  },
  alternates: {
    canonical: "/",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  email: SITE_CONFIG.email,
  telephone: SITE_CONFIG.phone,
  sameAs: [SITE_CONFIG.linkedin, SITE_CONFIG.instagram],
  description: SITE_CONFIG.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full scroll-smooth antialiased ${ubuntu.variable} ${ptSans.variable} ${changaOne.variable}`}
    >
      <body
        className="min-h-full flex flex-col bg-[#f4f8ff] text-[#1e1d1b]"
        style={{ fontFamily: "var(--font-pt-sans), var(--font-ubuntu), sans-serif" }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
