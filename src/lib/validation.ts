export interface ValidationResult {
  isValid: boolean;
  error: string | null;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates an email address against standard formatting rules.
 * Returns a structured validation result without throwing.
 */
export function validateEmail(rawValue: string): ValidationResult {
  try {
    const value = typeof rawValue === "string" ? rawValue.trim() : "";

    if (!value) {
      return {
        isValid: false,
        error: "Please enter your email address.",
      };
    }

    if (value.length > 254) {
      return {
        isValid: false,
        error: "Email address is too long.",
      };
    }

    if (!EMAIL_REGEX.test(value)) {
      return {
        isValid: false,
        error: "Enter a valid email address (e.g., name@business.com).",
      };
    }

    return { isValid: true, error: null };
  } catch {
    return {
      isValid: false,
      error: "Unable to validate email address.",
    };
  }
}
