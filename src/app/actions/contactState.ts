export type ContactField = 'name' | 'email' | 'message';

export type ContactState = {
  status: 'idle' | 'error' | 'failure' | 'success';
  errors: Partial<Record<ContactField, string>>;
  /** Введене людиною: React 19 скидає форму після action, тому значення повертаються в поля. */
  values: Record<ContactField, string>;
};

export const initialContactState: ContactState = {
  status: 'idle',
  errors: {},
  values: { name: '', email: '', message: '' },
};

/** Поле-пастка: назва навмисно не схожа на контактні, щоб її не чіпало автозаповнення. */
export const TRAP_FIELD = 'extra_check';
