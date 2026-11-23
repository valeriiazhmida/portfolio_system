import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VALERIA ZHMIDA",
  description: "UX/UI дизайнер для малого та середнього бізнесу",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
