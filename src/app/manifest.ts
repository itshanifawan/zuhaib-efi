import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Zuhaib EFI Automobiles",
    short_name: "Zuhaib EFI",
    description:
      "Professional EFI diagnostics, ECU, hybrid car, and mechanical services in Peshawar, Pakistan.",
    start_url: "/",
    display: "standalone",
    background_color: "#07111d",
    theme_color: "#07111d",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
