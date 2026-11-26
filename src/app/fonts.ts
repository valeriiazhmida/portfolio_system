import { Inter, Julius_Sans_One, Playfair_Display } from "next/font/google";

// Заголовки: H1 (500) і курсивний акцент у ньому.
export const fontHeading = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

// Інтерфейс і підзаголовок (світлі, звичайні й середні накреслення).
export const fontUi = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

// Логотип. Одне накреслення (400), лише великі літери. Кирилиці в цьому
// шрифті немає (лише latin і latin-ext), тому логотип пишемо латинкою.
export const fontLogo = Julius_Sans_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-julius",
  display: "swap",
});
