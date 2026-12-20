import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Лише для dev-сервера: без цього на сторінці, відкритій не через localhost,
  // не запускаються скрипти (зокрема не відкривається меню).
  allowedDevOrigins: ["127.0.0.1", "192.168.0.145"],
  // Storybook лежить у public/storybook і використовує відносні шляхи,
  // тому адреса /storybook/ має лишатися зі слешем, без редиректу на /storybook.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [{ source: "/storybook/", destination: "/storybook/index.html" }];
  },
  // Кейси читаються з файлів під час роботи сайту на Vercel (оновлення сторінки раз на хвилину).
  // Без цього файли кейсів не потрапляють на сервер і сторінка кейсу віддає 404.
  outputFileTracingIncludes: {
    "/work": ["./src/content/work/**/*", "./public/images/work/**/*", "./keystatic.config.tsx"],
    "/work/*": ["./src/content/work/**/*", "./public/images/work/**/*", "./keystatic.config.tsx"],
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
