'use server';

import { Resend } from 'resend';
import { initialContactState, TRAP_FIELD, type ContactState } from './contactState';

const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_LIMIT = 1000;
const MAIL_FROM = 'Портфоліо <onboarding@resend.dev>';
const MAIL_TO = 'valeriiazhmida@gmail.com';

/** Надсилає заявку листом. Повертає false за будь-якої помилки й пише її в лог без ключа. */
async function sendContactEmail(name: string, email: string, message: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;

  try {
    if (!apiKey) throw new Error('Змінну RESEND_API_KEY не задано');

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: email,
      subject: `Заявка з сайту від ${name.replace(/\s+/g, ' ')}`,
      text: `Ім’я: ${name}\nПошта: ${email}\n\nПовідомлення:\n${message}`,
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);

    return true;
  } catch (error) {
    const details = error instanceof Error ? (error.stack ?? error.message) : String(error);
    // Текст помилки може містити заголовок із ключем, тому вирізаємо його.
    console.error(
      'Заявку з форми не надіслано:',
      apiKey ? details.replaceAll(apiKey, '[ключ приховано]') : details,
    );
    return false;
  }
}

/** Перевіряє форму заявки й надсилає її листом через Resend. */
export async function submitContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const success: ContactState = { ...initialContactState, status: 'success' };

  // Пастку заповнюють лише боти: відповідаємо як на успіх і нічого не робимо.
  if (formData.get(TRAP_FIELD)) return success;

  const read = (key: string) => {
    const value = formData.get(key);
    // Перенос рядка приходить як \r\n, а людина бачить один символ.
    return typeof value === 'string' ? value.replace(/\r\n/g, '\n') : '';
  };

  const values = { name: read('name'), email: read('email'), message: read('message') };
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  const errors: ContactState['errors'] = {};
  if (!name) errors.name = 'Введіть ім’я';
  if (!email) errors.email = 'Введіть пошту';
  else if (!EMAIL_FORMAT.test(email)) errors.email = 'Пошта має бути у форматі name@example.com';
  if (!message) errors.message = 'Введіть повідомлення';
  else if (message.length > MESSAGE_LIMIT) {
    errors.message = 'Повідомлення має містити не більше 1000 символів';
  }

  if (Object.keys(errors).length > 0) return { status: 'error', errors, values };

  const sent = await sendContactEmail(name, email, message);
  return sent ? success : { status: 'failure', errors: {}, values };
}
