import { fetchRepoFile, getPreview } from '@/lib/preview';

/* Картинки кейсів у превʼю: беруться з GitHub, бо в задеплоєній теці `public/` нових ще немає. */
const types: Record<string, string> = {
  avif: 'image/avif',
  gif: 'image/gif',
  jpeg: 'image/jpeg',
  jpg: 'image/jpeg',
  png: 'image/png',
  svg: 'image/svg+xml',
  webp: 'image/webp',
};

export async function GET(_request: Request, { params }: RouteContext<'/api/preview/image/[...path]'>) {
  const segments = (await params).path.map((segment) => decodeURIComponent(segment));
  const filePath = segments.join('/');
  const type = types[filePath.split('.').pop()?.toLowerCase() ?? ''];
  const safe =
    filePath.startsWith('images/work/') &&
    !segments.some((segment) => segment === '..' || /[\\/]/.test(segment));

  const preview = await getPreview();
  if (!safe || !type || preview?.source !== 'github') return new Response(null, { status: 404 });

  const file = await fetchRepoFile(`public/${filePath}`, preview.token);
  if (!file.ok) return new Response(null, { status: 404 });

  return new Response(file.body, {
    headers: {
      'Content-Type': type,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      // SVG, відкритий напряму, не повинен виконувати скрипти.
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  });
}
