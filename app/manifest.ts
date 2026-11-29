import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "برايد آيديا لأنظمة الذكاء الاصطناعي",
    short_name: "برايد آيديا",
    description: "حلول ذكاء اصطناعي مؤسسية، مساعدين باللغة العربية، أتمتة وتكامل أنظمة.",
    lang: "ar",
    dir: "rtl",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#001322",
    theme_color: "#001322",
    categories: ["business", "productivity", "technology"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
    ],
  };
}
