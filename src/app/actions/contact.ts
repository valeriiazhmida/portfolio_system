'use server';

import { initialContactState, TRAP_FIELD, type ContactState } from './contactState';

const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_LIMIT = 1000;

/** Перевіряє форму заявки. Листа поки не надсилає. */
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

  return success;
}
