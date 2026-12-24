import type { Metadata } from "next";
import "../globals.css";
import { Suspense } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { defaultOgImage, siteName } from "@/lib/seo";
import { fontHeading, fontLogo, fontUi } from "../fonts";

const description = "UX/UI дизайнер для малого та середнього бізнесу";

export const metadata: Metadata = {
  // Адреса живого сайту: від неї Next.js робить повні адреси картинок для шерингу.
  metadataBase: new URL("https://portfoliosystem.vercel.app"),
  title: siteName,
  description,
  openGraph: {
    type: "website",
    siteName,
    title: siteName,
    description,
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${fontHeading.variable} ${fontUi.variable} ${fontLogo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas font-ui text-text">
        {/* Бічні поля зовні, щоб ширина контенту дорівнювала max-w-page. */}
        <div className="px-4 pb-8 md:px-8">
          <div className="mx-auto flex w-full max-w-page flex-col gap-section">
            <div className="flex flex-col">
              {/* Видно лише в режимі превʼю чернеток. */}
              <Suspense fallback={null}>
                <PreviewBanner />
              </Suspense>
              {/* Окремий шар під час переходу між сторінками; `z-10` лишає меню поверх вмісту. */}
              <div className="relative z-10 pt-4" style={{ viewTransitionName: "site-header" }}>
                <Header />
              </div>
              <main className="flex flex-col gap-section">{children}</main>
            </div>
            <ScrollReveal>
              <Footer />
            </ScrollReveal>
          </div>
        </div>
      </body>
    </html>
  );
}
