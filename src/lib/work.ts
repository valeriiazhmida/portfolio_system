import { createReader } from '@keystatic/core/reader';
import Markdoc from '@markdoc/markdoc';
import { imageSize } from 'image-size';
import { cacheLife } from 'next/cache';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import keystaticConfig from '../../keystatic.config';

/* Кейси з Keystatic (`src/content/work/<slug>/index.mdoc`). Читаємо лише з диска, у браузер дані
   йдуть уже готовими. Чернетки (`draft: true`) відсіюються тут, в одному місці: список, сторінки,
   `generateStaticParams` і «Інші роботи» отримують лише опубліковані кейси.

   Читання файлів з 'use cache': з Cache Components воно інакше вважається «незакешованими даними»
   і ламає попередню генерацію сторінки. Тому функції повертають лише прості дані.
   `cacheLife('minutes')`: правки з адмінки видно за хвилину; одразу — жорстке оновлення сторінки
   (Ctrl+Shift+R) у dev-сервері. */

const reader = createReader(process.cwd(), keystaticConfig);

/* Той самий шаблон, що в `keystatic.config.tsx`: адресу з URL перевіряємо, перш ніж іти до файлів. */
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Картинка з розмірами файлу: `next/image` потребує справжні `width` і `height`. */
export interface WorkImage {
  src: string;
  width: number;
  height: number;
}

/** Дані для картки кейсу. */
export interface WorkSummary {
  slug: string;
  title: string;
  role: string;
  year: number;
  order: number;
  tags: string[];
  summary: string;
  cover: WorkImage | null;
  coverAlt: string;
  ogImage: string | null;
}

/** Повний кейс: картка плюс текст у форматі Markdoc (рядок, щоб його можна було кешувати). */
export interface WorkCase extends WorkSummary {
  body: string;
}

const imagesRoot = path.join(process.cwd(), 'public');

/** Розміри картинки з теки `public/images/work/`. Нема файлу або чужий шлях — `null`. */
export async function getImage(src: string | null): Promise<WorkImage | null> {
  'use cache';
  cacheLife('minutes');
  if (!src || !src.startsWith('/images/work/') || src.includes('..')) return null;
  try {
    const { width, height } = imageSize(await readFile(path.join(imagesRoot, src)));
    return { src, width, height };
  } catch (error) {
    console.error(`Не вдалося прочитати картинку ${src}:`, error);
    return null;
  }
}

async function toSummary(
  slug: string,
  entry: NonNullable<Awaited<ReturnType<typeof reader.collections.work.read>>>,
): Promise<WorkSummary> {
  return {
    slug,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    order: entry.order,
    tags: [...entry.tags].filter(Boolean),
    summary: entry.summary,
    cover: await getImage(entry.cover),
    coverAlt: entry.coverAlt,
    ogImage: entry.ogImage,
  };
}

/** Опубліковані кейси за полем «Order» (1 першим); однакові числа розрізняє назва адреси. */
export async function getPublishedWork(): Promise<WorkSummary[]> {
  'use cache';
  cacheLife('minutes');
  const all = await reader.collections.work.all();
  const published = await Promise.all(
    all.filter(({ entry }) => !entry.draft).map(({ slug, entry }) => toSummary(slug, entry)),
  );
  return published.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

/** Один опублікований кейс. Чернетка й невідома адреса дають `null`, як ніби кейсу немає. */
export async function getWorkCase(slug: string): Promise<WorkCase | null> {
  'use cache';
  cacheLife('minutes');
  if (!slugPattern.test(slug)) return null;
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;
  const { node } = await entry.content();
  return { ...(await toSummary(slug, entry)), body: Markdoc.format(node) };
}
