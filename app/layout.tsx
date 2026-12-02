import type { Metadata } from "next";
import { Archivo, Figtree, Instrument_Serif, Syne } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Mu'jiza Engineering Designs — The Art of Building Wonders",
  description:
    "Multidisciplinary engineering and design consultancy bridging UAE front-end delivery with India engineering excellence. Civil, Structural, MEP, BIM & Mechanical Design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${figtree.variable} ${instrumentSerif.variable} ${syne.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-[var(--font-figtree)]">{children}</body>
    </html>
  );
}
