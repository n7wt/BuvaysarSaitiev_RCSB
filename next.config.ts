import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Проект ориентирован на статический экспорт для деплоя на хостинг Reg.ru
  output: "export",
  // Базовые настройки оптимизации
  reactStrictMode: true,
  trailingSlash: true,
  // При необходимости можно указать домен
  // assetPrefix: "https://rcsb74.ru",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
