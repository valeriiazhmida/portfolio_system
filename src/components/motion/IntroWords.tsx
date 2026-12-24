import { Fragment } from 'react';

/* Ділить заголовок на слова для виходу по черзі. Ділимо лише за звичайними пробілами,
   тож слова, зʼєднані нерозривним пробілом, зʼявляються разом. */
export function IntroWords({ text, scroll = false }: { text: string; scroll?: boolean }) {
  /* `scroll`: заголовок нижче першого екрана, слова чекають на скрол (`ScrollReveal`). */
  const mark = scroll ? { 'data-reveal': 'title' } : { 'data-intro': 'title' };
  return text.split(' ').map((word, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      {word && (
        <span {...mark} className="inline-block">
          {word}
        </span>
      )}
    </Fragment>
  ));
}
