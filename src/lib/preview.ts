import { cookies, draftMode } from 'next/headers';
import { cache } from 'react';
import keystaticConfig from '../../keystatic.config';

/* Превʼю чернеток. Увімкнений Draft Mode сам по собі нічого не відкриває: на живому сайті чернетки
   читаються з GitHub лише з токеном, який Keystatic кладе в cookie після входу, і лише якщо цей
   користувач має право писати в репозиторій. Локально (storage `local`) файли читаються з диска. */

export type Preview = { source: 'local' } | { source: 'github'; token: string };

const TOKEN_COOKIE = 'keystatic-gh-access-token';
/** Гілка, з якої читаємо в превʼю: Keystatic зберігає саме в неї. */
export const PREVIEW_BRANCH = 'main';

const { storage } = keystaticConfig;
export const githubRepo: `${string}/${string}` | null =
  storage.kind === 'github'
    ? typeof storage.repo === 'string'
      ? storage.repo
      : `${storage.repo.owner}/${storage.repo.name}`
    : null;

function githubHeaders(token: string, accept = 'application/vnd.github+json') {
  return { Authorization: `Bearer ${token}`, Accept: accept };
}

/* Репозиторій відкритий, тож самого входу через GitHub замало: увійти може будь-хто. */
const canEdit = cache(async (token: string): Promise<boolean> => {
  try {
    const response = await fetch(`https://api.github.com/repos/${githubRepo}`, {
      headers: githubHeaders(token),
      cache: 'no-store',
    });
    if (!response.ok) return false;
    const repo: { permissions?: { push?: boolean } } = await response.json();
    return repo.permissions?.push === true;
  } catch (error) {
    console.error('Превʼю: не вдалося перевірити доступ у GitHub:', error);
    return false;
  }
});

/** Звідки читати чернетки для цього запиту. `local` або перевірений токен; інакше `null`. */
export async function getEditorAccess(): Promise<Preview | null> {
  if (!githubRepo) return { source: 'local' };
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  if (!token || !(await canEdit(token))) return null;
  return { source: 'github', token };
}

/** Те саме, але лише в режимі превʼю. Поза ним `null`, cookie не читаються, сторінки статичні.
    Не викликати всередині `'use cache'` і в `generateStaticParams`. */
export async function getPreview(): Promise<Preview | null> {
  const { isEnabled } = await draftMode();
  return isEnabled ? getEditorAccess() : null;
}

/** Файл з репозиторію, ще до деплою. */
export function fetchRepoFile(filePath: string, token: string): Promise<Response> {
  const encoded = filePath.split('/').map(encodeURIComponent).join('/');
  return fetch(
    `https://api.github.com/repos/${githubRepo}/contents/${encoded}?ref=${PREVIEW_BRANCH}`,
    { headers: githubHeaders(token, 'application/vnd.github.raw+json'), cache: 'no-store' },
  );
}
