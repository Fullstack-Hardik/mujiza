import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mu'jiza Engineering Designs — The Art of Building Wonders",
  description:
    "Multidisciplinary engineering and design consultancy bridging UAE front-end delivery with India engineering excellence. Civil, Structural, MEP, BIM & Mechanical Design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Asimovian&family=Changa+One:ital@0;1&family=Ubuntu:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,500;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col" style={{ fontFamily: "'Ubuntu', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
