import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kiril Lotin Konvertor",
    short_name: "Kiril Lotin",
    description:
      "Oʻzbekcha matn, Word, Excel, PowerPoint va .txt fayllarni kirilldan lotinga, lotindan kirillga va yangi lotin alifbosiga oʻgiradi. Internetsiz ham ishlaydi.",
    start_url: "/",
    scope: "/",
    id: "/",
    display: "standalone",
    background_color: "#0c49f2",
    theme_color: "#0c49f2",
    lang: "uz",
    dir: "ltr",
    categories: ["utilities", "productivity", "education"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon.png",
        sizes: "96x96",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
