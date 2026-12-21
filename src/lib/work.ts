import { createReader } from '@keystatic/core/reader';
import { createGitHubReader } from '@keystatic/core/reader/github';
import Markdoc from '@markdoc/markdoc';
import { imageSize } from 'image-size';
import { cacheLife } from 'next/cache';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { draftMode } from 'next/headers';
import keystaticConfig from '../../keystatic.config';
import { fetchRepoFile, getEditorAccess, githubRepo, PREVIEW_BRANCH, type Preview } from './preview';

/* Кейси з Keystatic (`src/content/work/<slug>/index.mdoc`). Читаємо лише з диска, у браузер дані
   йдуть уже готовими. Чернетки (`draft: true`) відсіюються тут, в одному місці: список, сторінки,
   `generateStaticParams` і «Інші роботи» отримують лише опубліковані кейси. Виняток — режим превʼю
   (`preview.ts`): тоді чернетки видно, а на живому сайті все читається прямо з GitHub.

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
  /** Картинка з превʼю: її віддає наш маршрут з cookie, оптимізатор `next/image` її не дістане. */
  unoptimized?: boolean;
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

function isWorkImage(src: string | null): src is string {
  return !!src && src.startsWith('/images/work/') && !src.includes('..');
}

async function readLocalImage(src: string | null): Promise<WorkImage | null> {
  if (!isWorkImage(src)) return null;
  try {
    const { width, height } = imageSize(await readFile(path.join(imagesRoot, src)));
    return { src, width, height };
  } catch (error) {
    console.error(`Не вдалося прочитати картинку ${src}:`, error);
    return null;
  }
}

/* Нової картинки ще немає в задеплоєній теці `public/`, тому в превʼю беремо її з GitHub. */
async function readImage(src: string | null, preview: Preview | null): Promise<WorkImage | null> {
  if (preview?.source !== 'github') return readLocalImage(src);
  if (!isWorkImage(src)) return null;
  try {
    const response = await fetchRepoFile(`public${src}`, preview.token);
    if (!response.ok) throw new Error(`GitHub: ${response.status}`);
    const { width, height } = imageSize(new Uint8Array(await response.arrayBuffer()));
    return { src: `/api/preview/image${src}`, width, height, unoptimized: true };
  } catch (error) {
    console.error(`Не вдалося прочитати картинку ${src} з GitHub:`, error);
    return null;
  }
}

/** Розміри картинки з теки `public/images/work/`. Нема файлу або чужий шлях — `null`. */
export async function getImage(src: string | null): Promise<WorkImage | null> {
  const { isEnabled } = await draftMode();
  return isEnabled ? readImage(src, await getEditorAccess()) : getPublishedImage(src);
}

async function getPublishedImage(src: string | null): Promise<WorkImage | null> {
  'use cache';
  cacheLife('minutes');
  return readLocalImage(src);
}

function readerFor(preview: Preview | null) {
  return preview?.source === 'github' && githubRepo
    ? createGitHubReader(keystaticConfig, {
        repo: githubRepo,
        ref: PREVIEW_BRANCH,
        token: preview.token,
      })
    : reader;
}

async function toSummary(
  slug: string,
  entry: NonNullable<Awaited<ReturnType<typeof reader.collections.work.read>>>,
  preview: Preview | null,
): Promise<WorkSummary> {
  return {
    slug,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    order: entry.order,
    tags: [...entry.tags].filter(Boolean),
    summary: entry.summary,
    cover: await readImage(entry.cover, preview),
    coverAlt: entry.coverAlt,
    ogImage: entry.ogImage,
  };
}

/* Список за полем «Order» (1 першим); однакові числа розрізняє назва адреси.
   Без превʼю чернетки відсіюються. */
async function readList(preview: Preview | null): Promise<WorkSummary[]> {
  const all = await readerFor(preview).collections.work.all();
  const visible = await Promise.all(
    all
      .filter(({ entry }) => preview || !entry.draft)
      .map(({ slug, entry }) => toSummary(slug, entry, preview)),
  );
  return visible.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

async function readCase(slug: string, preview: Preview | null): Promise<WorkCase | null> {
  if (!slugPattern.test(slug)) return null;
  const entry = await readerFor(preview).collections.work.read(slug);
  if (!entry || (entry.draft && !preview)) return null;
  const { node } = await entry.content();
  return { ...(await toSummary(slug, entry, preview)), body: Markdoc.format(node) };
}

/** Лише опубліковані кейси, незалежно від превʼю (для `generateStaticParams`). */
export async function getPublishedWork(): Promise<WorkSummary[]> {
  'use cache';
  cacheLife('minutes');
  return readList(null);
}

async function getPublishedCase(slug: string): Promise<WorkCase | null> {
  'use cache';
  cacheLife('minutes');
  return readCase(slug, null);
}

/* У режимі превʼю кешовані функції не викликаємо, навіть коли вхід застарів і показуються лише
   опубліковані кейси: Next.js у Draft Mode однаково не кешує, а після читання cookie повідомляє
   про помилку пререндеру. */

/** Кейси для сторінок: опубліковані, а в режимі превʼю — разом із чернетками. */
export async function getWorkList(): Promise<WorkSummary[]> {
  const { isEnabled } = await draftMode();
  return isEnabled ? readList(await getEditorAccess()) : getPublishedWork();
}

/** Один кейс. Поза превʼю чернетка й невідома адреса дають `null`, як ніби кейсу немає. */
export async function getWorkCase(slug: string): Promise<WorkCase | null> {
  const { isEnabled } = await draftMode();
  return isEnabled ? readCase(slug, await getEditorAccess()) : getPublishedCase(slug);
}
