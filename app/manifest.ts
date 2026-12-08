import type { MetadataRoute } from "next";
import { MUJIZA_BRAND } from "@/lib/mujiza-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: MUJIZA_BRAND.name,
    short_name: MUJIZA_BRAND.shortName,
    description:
      "Civil, structural, BIM/MEP, and mechanical engineering consultancy operating across UAE and India.",
    start_url: "/",
    display: "standalone",
    background_color: "#080808",
    theme_color: "#080808",
    icons: [
      {
        src: "/images/mujiza-logo.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
