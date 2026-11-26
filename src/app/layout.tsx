import type { Metadata } from "next";
import "./globals.css";
import { fontHeading, fontLogo, fontUi } from "./fonts";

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
        {children}
      </body>
    </html>
  );
}
