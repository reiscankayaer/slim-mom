// Same limits as server/schemas/auth.js.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_MIN = 2;
const NAME_MAX = 50;
const PASSWORD_MIN = 8;
const PASSWORD_MAX_BYTES = 72;

const validateName = name => {
  if (!name) return 'Enter your name';
  if (name.length < NAME_MIN || name.length > NAME_MAX) {
    return `Use ${NAME_MIN} to ${NAME_MAX} characters`;
  }
};

const validateEmail = email => {
  if (!email) return 'Enter your email';
  if (!EMAIL_PATTERN.test(email)) return 'Enter a valid email';
};

const validateNewPassword = password => {
  if (!password) return 'Enter a password';
  if (password.length < PASSWORD_MIN) return `Use at least ${PASSWORD_MIN} characters`;
  if (new Blob([password]).size > PASSWORD_MAX_BYTES) return 'This password is too long';
};

const withoutEmpty = errors =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message));

export const validateRegistration = ({ name, email, password }) =>
  withoutEmpty({
    name: validateName(name),
    email: validateEmail(email),
    password: validateNewPassword(password),
  });

export const validateLogin = ({ email, password }) =>
  withoutEmpty({
    email: validateEmail(email),
    password: password ? undefined : 'Enter your password',
  });
