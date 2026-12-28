/** Reglas de correo y contraseña de TextInput, sin nada de React. */

// Email validation regex (más completa)
export const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

// Function to suggest email corrections
export const suggestEmailCorrection = (email: string): string | null => {
  if (!email || !email.includes("@")) return null;

  const [localPart, domainPart] = email.split("@");
  if (!domainPart) return null;

  // Check for common typos in domains
  const typos: Record<string, string> = {
    "gmial.com": "gmail.com",
    "gmai.com": "gmail.com",
    "gmil.com": "gmail.com",
    "hotmial.com": "hotmail.com",
    "hotmal.com": "hotmail.com",
    "outlok.com": "outlook.com",
    "yahooo.com": "yahoo.com",
    "yaho.com": "yahoo.com",
  };

  if (typos[domainPart.toLowerCase()]) {
    return `${localPart}@${typos[domainPart.toLowerCase()]}`;
  }

  return null;
};

export type PasswordStrengthKey =
  "none" | "weak" | "fair" | "good" | "strong" | "very-strong";

export const checkPasswordStrength = (password: string) => {
  if (!password) return { score: 0, strength: "none" as PasswordStrengthKey };

  let score = 0;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);
  const isLongEnough = password.length >= 8;

  if (hasLowerCase) score++;
  if (hasUpperCase) score++;
  if (hasNumbers) score++;
  if (hasSpecialChar) score++;
  if (isLongEnough) score++;

  if (score <= 1) return { score, strength: "weak" as PasswordStrengthKey };
  if (score <= 2) return { score, strength: "fair" as PasswordStrengthKey };
  if (score <= 3) return { score, strength: "good" as PasswordStrengthKey };
  if (score === 4) return { score, strength: "strong" as PasswordStrengthKey };
  return { score, strength: "very-strong" as PasswordStrengthKey };
};
