export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export interface ValidationErrors {
  [key: string]: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(form: ContactFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!form.name.trim()) {
    errors.name = "Name is required";
  }

  if (!form.email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(form.email)) {
    errors.email = "Please enter a valid email";
  }

  if (!form.message.trim()) {
    errors.message = "Message is required";
  }

  return errors;
}

/**
 * Sanitize a string for safe storage/display.
 * Strips leading/trailing whitespace and limits length.
 */
export function sanitizeString(value: string, maxLength = 5000): string {
  return value.trim().slice(0, maxLength);
}
