import type { NextConfig } from "next";

const API_URL = process.env.API_URL ?? "http://localhost:8080";

const nextConfig: NextConfig = {
  // Sem o botão "N" do Next por cima da loja durante o desenvolvimento.
  devIndicators: false,
  // As fotos dos produtos saem de public/uploads (veja scripts/fotos.mjs). As enviadas pelo painel, só da API:
  // na Vercel isso ainda não funciona, porque falta o Cloudflare para guardá-las.
  async rewrites() {
    if (process.env.VERCEL) return [];
    return ["/uploads/:arquivo", "/uploads/p/:arquivo"].map((source) => ({ source, destination: `${API_URL}/uploads/:arquivo` }));
  },
  // O nome da foto nunca se repete, então o navegador pode guardá-la para sempre.
  async headers() {
    return [{ source: "/uploads/:caminho*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
  // As luvas ficavam em /luvas antes de a loja vender roupas e acessórios.
  async redirects() {
    return [
      { source: "/luvas", destination: "/produtos?categoria=LUVAS", permanent: false },
      { source: "/luvas/:slug", destination: "/produtos/:slug", permanent: false },
    ];
  },
  images: {
    // Poucos tamanhos: a Vercel limita quantas fotos redimensiona por mês.
    imageSizes: [256],
    deviceSizes: [640, 1080, 1920],
    minimumCacheTTL: 2678400,
    localPatterns: [
      { pathname: "/vitrine/**", search: "" },
      { pathname: "/banners/**", search: "" },
      { pathname: "/n1/**", search: "" },
    ],
  },
  experimental: {
    // Envio de fotos no painel: até 12 fotos, a API limita o total a 30 MB.
    serverActions: { bodySizeLimit: "32mb" },
    proxyClientMaxBodySize: "32mb",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
