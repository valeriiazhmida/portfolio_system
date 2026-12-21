'use client';

import { exitPreview } from '@/app/actions/preview';
import { Button } from '@/components/Button';

export function PreviewExitButton() {
  return (
    <form action={exitPreview}>
      <Button type="submit" variant="secondary">
        Вийти з превʼю
      </Button>
    </form>
  );
}
