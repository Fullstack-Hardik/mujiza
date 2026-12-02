import type { Metadata } from "next";
import { Changa_One, Ubuntu } from "next/font/google";
import "./globals.css";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-ubuntu",
});

const changaOne = Changa_One({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-changa-one",
});

export const metadata: Metadata = {
  title: "Mu'jiza Engineering Designs — The Art of Building Wonders",
  description:
    "Multidisciplinary engineering and design consultancy bridging UAE front-end delivery with India engineering excellence. Civil, Structural, MEP, BIM & Mechanical Design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full scroll-smooth antialiased ${ubuntu.variable} ${changaOne.variable}`}>
      <body className="min-h-full flex flex-col" style={{ fontFamily: "var(--font-ubuntu), sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
