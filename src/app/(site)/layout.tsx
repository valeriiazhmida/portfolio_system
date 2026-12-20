import type { Metadata } from "next";
import "../globals.css";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { fontHeading, fontLogo, fontUi } from "../fonts";

export const metadata: Metadata = {
  title: "VALERIA ZHMIDA",
  description: "UX/UI дизайнер для малого та середнього бізнесу",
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
              <div className="pt-4">
                <Header />
              </div>
              <main className="flex flex-col gap-section">{children}</main>
            </div>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
