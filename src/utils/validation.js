const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateName(name) {
  const value = name.trim();
  if (value.length < 2) return "Enter your full name.";
  if (!/^[A-Za-z][A-Za-z .'-]{1,58}$/.test(value)) {
    return "Use letters, spaces, apostrophes, or hyphens.";
  }
  return "";
}

export function validateEmail(email) {
  if (!email.trim()) return "Enter your email address.";
  if (!EMAIL_PATTERN.test(email.trim())) return "Enter a valid email address.";
  return "";
}

export function validatePassword(password) {
  if (!password) return "Enter a password.";
  if (password.length < 8) return "Use at least 8 characters.";
  if (!/[A-Za-z]/.test(password)) return "Include at least one letter.";
  if (!/\d/.test(password)) return "Include at least one number.";
  return "";
}

export function validateConfirm(password, confirm) {
  if (!confirm) return "Confirm your password.";
  if (password !== confirm) return "Passwords do not match.";
  return "";
}

export const MAX_RESUME_BYTES = 5 * 1024 * 1024;

export function validateResumeFile(file) {
  if (!file) return "Choose a PDF resume before analysing.";
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!isPdf) return "Only PDF resumes are accepted.";
  if (file.size === 0) return "This file is empty.";
  if (file.size > MAX_RESUME_BYTES) return "The file is larger than 5 MB.";
  return "";
}
