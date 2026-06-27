import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverActions: false,
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Désactiver la génération de sitemap automatique pour l'export statique
  trailingSlash: true,
};

export default nextConfig;
