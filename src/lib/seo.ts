import type { Metadata } from 'next';

/* Спільне для SEO: назва сайту й картинка для шерингу, якщо в сторінки немає своєї. */
export const siteName = 'VALERIA ZHMIDA';
export const defaultOgImage = '/og-default.jpg';

/** Метадані сторінки: title, description і ті самі og:title, og:description.
    `openGraph` сторінки замінює layout'ний повністю, тому картинка тут задається знову. */
export function pageMetadata(
  title: string,
  description: string,
  image: string = defaultOgImage,
): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, images: [image] },
  };
}
