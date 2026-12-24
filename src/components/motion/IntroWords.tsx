import { Fragment } from 'react';

/* Ділить заголовок на слова для виходу по черзі. Ділимо лише за звичайними пробілами,
   тож слова, зʼєднані нерозривним пробілом, зʼявляються разом. */
export function IntroWords({ text }: { text: string }) {
  return text.split(' ').map((word, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      {word && (
        <span data-intro="title" className="inline-block">
          {word}
        </span>
      )}
    </Fragment>
  ));
}
