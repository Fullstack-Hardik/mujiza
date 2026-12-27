import type { Metadata } from "next";
import Script from "next/script";
import { Instrument_Sans, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { MUJIZA_BRAND, SITE_URL } from "@/lib/mujiza-data";
import { ThemeProvider } from "@/components/theme-provider";
import { FloatingActions } from "@/components/floating-actions";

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
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "IJVCw3JSPH_QhxhgHFkIlCkHYRmmPSO_7velH3NLuuE",
  },
  title: {
    default: "MUJIZA — Civil & Mechanical Engineering Designs | Dubai, UAE",
    template: "%s | MUJIZA Engineering Designs",
  },
  description:
    "Mu'jiza Engineering Designs provides civil, structural, architectural, 3D BIM/MEP, and mechanical & manufacturing engineering services in Dubai, UAE backed by India engineering delivery.",
  keywords: [
    "engineering design consultants Dubai",
    "civil engineering consultants Dubai",
    "structural engineering Dubai UAE",
    "MEP engineering consultants Dubai",
    "3D BIM clash detection UAE",
    "mechanical engineering design Dubai",
    "BOQ estimation quantity surveying Dubai",
    "Dubai Municipality approval drawings",
    "sheet metal production support India UAE",
    "DFM DFA CNC CAM engineering",
    "CAD drafting outsourcing UAE",
    "Mu'jiza Engineering Designs",
  ],
  other: {
    "geo.region": "AE-DU",
    "geo.placename": "Dubai, United Arab Emirates",
    "geo.position": "25.2048;55.2708",
    ICBM: "25.2048, 55.2708",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/mujiza-icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/images/mujiza-icon.png", sizes: "512x512", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: MUJIZA_BRAND.name,
    url: SITE_URL,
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
  logo: `${SITE_URL}/images/mujiza-logo.jpg`,
  image: `${SITE_URL}/images/mujiza-logo.jpg`,
  email: MUJIZA_BRAND.contact.primaryEmail,
  telephone: MUJIZA_BRAND.contact.phoneRaw,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sharjah Media City",
    addressLocality: "Sharjah",
    addressRegion: "Sharjah",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.2048,
    longitude: 55.2708,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: MUJIZA_BRAND.contact.phoneRaw,
    email: MUJIZA_BRAND.contact.primaryEmail,
    contactType: "customer service",
    areaServed: ["AE", "IN"],
    availableLanguage: ["English"],
  },
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "City", name: "Abu Dhabi" },
    { "@type": "City", name: "Sharjah" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "India" },
  ],
  knowsAbout: [
    "Civil Engineering",
    "Structural Engineering",
    "Architectural Planning",
    "3D BIM Modeling",
    "MEP Engineering",
    "Clash Detection",
    "Mechanical Engineering",
    "Sheet Metal Manufacturing Support",
    "DFM/DFA",
    "CNC/CAM Programming",
    "Quantity Surveying and BOQ Estimation",
  ],
  sameAs: [MUJIZA_BRAND.contact.instagramUrl, MUJIZA_BRAND.contact.linkedinUrl],
  description:
    "Civil, structural, BIM/MEP, and mechanical engineering design consultancy with UAE front-end project delivery in Dubai and India engineering & manufacturing back-end.",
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
        <ThemeProvider>
          {children}
          <FloatingActions />
        </ThemeProvider>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5R8VWHRS"
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </body>
    </html>
  );
}
