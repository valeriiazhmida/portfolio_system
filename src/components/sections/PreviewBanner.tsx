import { draftMode } from 'next/headers';
import { getPreview } from '@/lib/preview';
import { PreviewExitButton } from './PreviewExitButton';

/* Плашка режиму превʼю над шапкою. Якщо вхід у Keystatic застарів, чернетки не читаються —
   плашка каже про це й лишає кнопку виходу. */
export async function PreviewBanner() {
  if (!(await draftMode()).isEnabled) return null;
  const preview = await getPreview();

  return (
    <aside
      aria-label="Режим превʼю"
      className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-card border border-accent bg-surface p-4 font-ui text-body text-text"
    >
      <p>
        {preview ? (
          'Режим превʼю: чернетки видно лише вам.'
        ) : (
          <>
            Вхід у Keystatic застарів, чернетки приховані. Відкрийте{' '}
            {/* Адмінка має власний кореневий layout, тому звичайне посилання. */}
            <a
              href="/keystatic"
              className="rounded-control underline underline-offset-4 hover:text-accent active:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
            >
              адмінку
            </a>{' '}
            і запустіть превʼю ще раз.
          </>
        )}
      </p>
      <PreviewExitButton />
    </aside>
  );
}
