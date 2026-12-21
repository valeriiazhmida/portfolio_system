import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import type { NextRequest } from 'next/server';
import { getEditorAccess } from '@/lib/preview';

/* Вхід у превʼю: сюди веде посилання з адмінки (`previewUrl` у `keystatic.config.tsx`). */
export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get('slug') ?? '';
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return new Response('Неправильна адреса кейсу.', { status: 400 });
  }

  if (!(await getEditorAccess())) {
    return new Response(
      'Немає доступу до превʼю. Увійдіть в адмінку /keystatic і відкрийте превʼю ще раз.',
      { status: 401 },
    );
  }

  (await draftMode()).enable();
  redirect(`/work/${slug}`);
}
