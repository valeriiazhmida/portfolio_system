import type { ReactNode } from 'react';

// Окремий кореневий layout адмінки: без шапки, футера й фону сайту.
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
