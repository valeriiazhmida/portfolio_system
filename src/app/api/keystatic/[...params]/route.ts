import { makeRouteHandler } from '@keystatic/next/route-handler';
import config from '../../../../../keystatic.config';

/* Під час `next build` змінних Keystatic ще може не бути (їх додають у Vercel після створення
   GitHub App), а в GitHub-режимі без них обробник падає. Тому лише на час збірки підставляємо
   заглушки, щоб збірка проходила. Під час роботи сайту заглушок немає: без справжніх змінних
   вхід в адмінку не спрацює, і це видно з помилки. */
const isBuild = process.env.NEXT_PHASE === 'phase-production-build';
const buildOnly = isBuild ? 'build-placeholder' : undefined;

export const { GET, POST } = makeRouteHandler({
  config,
  clientId: process.env.KEYSTATIC_GITHUB_CLIENT_ID ?? buildOnly,
  clientSecret: process.env.KEYSTATIC_GITHUB_CLIENT_SECRET ?? buildOnly,
  secret: process.env.KEYSTATIC_SECRET ?? buildOnly,
});
