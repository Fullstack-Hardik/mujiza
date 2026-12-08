import type { Metadata } from "next";
import { Instrument_Sans, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { MUJIZA_BRAND } from "@/lib/mujiza-data";
import { ThemeProvider } from "@/components/theme-provider";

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

const isPreview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  metadataBase: new URL("https://mujizadesigns.ae"),
  title: {
    default: "MUJIZA — Civil & Mechanical Engineering Services | Dubai, UAE",
    template: "%s | MUJIZA Engineering Designs",
  },
  description:
    "Mu'jiza Engineering Designs provides civil, structural, 3D BIM/MEP, and mechanical & manufacturing engineering services in Dubai, UAE backed by India engineering delivery.",
  icons: {
    icon: [{ url: "/images/mujiza-logo.jpg", type: "image/jpeg" }],
    shortcut: "/images/mujiza-logo.jpg",
    apple: "/images/mujiza-logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: MUJIZA_BRAND.name,
    title: "MUJIZA — Civil & Mechanical Engineering Designs | UAE & India",
    description:
      "The Art of Building Wonders — Consult, Plan, Design, Execute. UAE Front-End client coordination paired with India Engineering & Manufacturing Excellence.",
    images: [
      {
        url: "/images/mujiza-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Mu'jiza Engineering Designs — UAE & India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MUJIZA — Civil & Mechanical Engineering Designs | UAE",
    description: "Powering UAE Projects with Smart Design from India.",
    images: ["/images/mujiza-logo.jpg"],
  },
  robots: isPreview
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: MUJIZA_BRAND.name,
  alternateName: MUJIZA_BRAND.arabicName,
  url: MUJIZA_BRAND.contact.website,
  logo: "https://mujizadesigns.ae/images/mujiza-logo.jpg",
  image: "https://mujizadesigns.ae/images/mujiza-logo.jpg",
  email: MUJIZA_BRAND.contact.primaryEmail,
  telephone: MUJIZA_BRAND.contact.phoneRaw,
  areaServed: [
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "India" },
  ],
  sameAs: [MUJIZA_BRAND.contact.instagramUrl, MUJIZA_BRAND.contact.linkedinUrl],
  description:
    "Civil, structural, BIM/MEP, and mechanical engineering design consultancy with UAE front-end project delivery and India engineering & manufacturing back-end.",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: MUJIZA_BRAND.name,
  alternateName: MUJIZA_BRAND.shortName,
  url: MUJIZA_BRAND.contact.website,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`scroll-smooth antialiased ${spaceGrotesk.variable} ${instrumentSans.variable} ${spaceMono.variable}`}
    >
      <body
        className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--accent)] selection:text-[var(--accent-contrast)] overflow-x-hidden"
        style={{ fontFamily: "var(--font-body), sans-serif" }}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: "(function(){try{var t=localStorage.getItem('mujiza-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){}})();",
          }}
        />
        {[organizationSchema, websiteSchema].map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
