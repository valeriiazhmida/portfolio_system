'use client';

import { useActionState, useEffect, useRef, useState, type FormEvent } from 'react';
import { submitContact } from '@/app/actions/contact';
import {
  initialContactState,
  TRAP_FIELD,
  type ContactField,
} from '@/app/actions/contactState';
import { ArtReveal } from '@/components/motion/ArtReveal';
import { Button } from '@/components/Button';
import { FormField } from '@/components/FormField';
import { ContactIllustration } from './ContactIllustration';

const fieldIds: Record<ContactField, string> = {
  name: 'contact-name',
  email: 'contact-email',
  message: 'contact-message',
};

const fieldOrder: ContactField[] = ['name', 'email', 'message'];

// Один стиль для тексту ліворуч і повідомлення про успіх праворуч.
const statement = 'text-lead font-normal lg:text-subheading lg:font-normal';
const highlight = 'font-medium text-accent';

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialContactState);
  const summaryRef = useRef<HTMLDivElement>(null);
  const failureRef = useRef<HTMLDivElement>(null);
  const sendingRef = useRef(false);
  const [messageLength, setMessageLength] = useState(0);

  // Кожна відповідь сервера — новий обʼєкт, тому фокус вертається на зведення щоразу.
  useEffect(() => {
    sendingRef.current = false;
    if (state.status === 'error') summaryRef.current?.focus();
    if (state.status === 'failure') failureRef.current?.focus();
  }, [state]);

  // Скасовує повторне надсилання, поки триває попереднє.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (sendingRef.current) {
      event.preventDefault();
      return;
    }
    sendingRef.current = true;
  };

  const success = state.status === 'success';

  return (
    <>
      <div className="flex flex-col gap-6 lg:justify-center">
        <div data-reveal="wipe" className="border-l-4 border-accent pl-4">
          <p className={statement}>
            Маєте <span className={highlight}>вакансію</span> чи пропозицію про співпрацю?{' '}
            <span className={highlight}>Напишіть мені</span>.
          </p>
        </div>
        <ArtReveal art="envelope">
          <ContactIllustration sent={success} />
        </ArtReveal>
      </div>

    <div className="flex w-full flex-col">
      {/* Контейнер є на сторінці завжди, щоб скрінрідер озвучив доданий текст. */}
      <div role="status" className={success ? 'flex flex-1 items-center' : ''}>
        {/* Біла підкладка прибирає бузковий відтінок картки під напівпрозорим синім. */}
        {success && (
          <div className="w-full rounded-card bg-on-accent">
            <p className="flex flex-col gap-2 rounded-card border-2 border-accent-hover/30 bg-accent-hover/15 p-6">
              <span className={statement}>
                <span className={highlight}>Повідомлення надіслано.</span>
              </span>{' '}
              <span className="text-body text-text-muted">
                Відповім на вказану вами пошту протягом одного робочого дня.
              </span>
            </p>
          </div>
        )}
      </div>

      {!success && state.status === 'error' && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="group"
          aria-labelledby="contact-errors-title"
          className="mb-4 flex flex-col gap-2 rounded-card border-2 border-danger bg-surface p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
        >
          <h3 id="contact-errors-title" className="text-lead font-medium text-danger">
            Перевірте поля форми
          </h3>
          <ul className="flex flex-col gap-2">
            {fieldOrder.map(
              (field) =>
                state.errors[field] && (
                  <li key={field}>
                    <a
                      href={`#${fieldIds[field]}`}
                      className="inline-block text-danger underline hover:text-textfocus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
                    >
                      {state.errors[field]}
                    </a>
                  </li>
                ),
            )}
          </ul>
        </div>
      )}

      {state.status === 'failure' && (
        <div
          ref={failureRef}
          tabIndex={-1}
          role="alert"
          className="mb-4 rounded-card border-2 border-danger bg-surface p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
        >
          <p className="text-danger">
            Повідомлення не надіслано через збій. Спробуйте надіслати ще раз або напишіть мені на
            пошту valeriiazhmida@gmail.com.
          </p>
        </div>
      )}

      {!success && (
        <form
          action={formAction}
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4"
        >
          <FormField
            id={fieldIds.name}
            label="Ім’я"
            name="name"
            autoComplete="name"
            defaultValue={state.values.name}
            error={state.errors.name}
          />
          <FormField
            id={fieldIds.email}
            label="Пошта"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={state.values.email}
            error={state.errors.email}
          />
          <FormField
            multiline
            rows={3}
            id={fieldIds.message}
            label="Повідомлення"
            name="message"
            counter={`${messageLength} / 1000`}
            counterOver={messageLength > 1000}
            onChange={(event) => setMessageLength(event.target.value.length)}
            defaultValue={state.values.message}
            error={state.errors.message}
          />

          {/* Пастка для ботів: не видно, не доступна з Tab і скрінрідерам. */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-extra-check">Не заповнюйте це поле</label>
            <input
              id="contact-extra-check"
              type="text"
              name={TRAP_FIELD}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="flex flex-col gap-3">
            <Button type="submit" disabled={pending} className="self-stretch whitespace-nowrap md:self-start">
              {pending ? 'Надсилання повідомлення…' : 'Надіслати повідомлення'}
            </Button>
          </div>
        </form>
      )}
    </div>
    </>
  );
}
