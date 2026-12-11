import type { NextConfig } from "next";

// Endereço público das fotos dos produtos, no R2 da Cloudflare.
const FOTOS_URL = process.env.FOTOS_URL ?? "https://pub-1ab0e05735db4c56bb476b204ae4937d.r2.dev";

const nextConfig: NextConfig = {
  // Sem o botão "N" do Next por cima da loja durante o desenvolvimento.
  devIndicators: false,
  // As fotos vêm da Cloudflare, mas passam pelo endereço da loja: a Vercel guarda uma cópia e entrega mais rápido.
  async rewrites() {
    return [{ source: "/uploads/:caminho*", destination: `${FOTOS_URL}/:caminho*` }];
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
    // Envio de fotos no painel: elas já saem reduzidas do navegador (veja src/lib/fotos.ts).
    serverActions: { bodySizeLimit: "4.5mb" },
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
