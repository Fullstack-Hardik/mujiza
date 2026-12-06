import type { Metadata } from "next";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { HomeSections } from "@/components/home-sections";

export const metadata: Metadata = {
  title: "MUJIZA — Civil & Mechanical Engineering Designs | UAE & India",
  description:
    "Mu'jiza Engineering Designs: The Art of Building Wonders. Civil, structural, BIM/MEP, and mechanical & manufacturing engineering powered by UAE front-end and India back-end.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <SiteNavbar transparentOnTop />
      <HomeSections />
      <SiteFooter />
    </>
  );
}
