const { ValidationError } = require("./errors");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function validateSignupInput(input) {
  const errors = [];
  const name = String(input?.name || "").trim();
  const email = normalizeEmail(input?.email);
  const password = String(input?.password || "");

  if (!name) {
    errors.push("Name is required.");
  } else if (name.length < 2 || name.length > 80) {
    errors.push("Name must be between 2 and 80 characters.");
  }

  if (!email) {
    errors.push("Email is required.");
  } else if (!EMAIL_REGEX.test(email)) {
    errors.push("Email is invalid.");
  }

  validatePasswordRules(password, errors);

  if (errors.length > 0) {
    throw new ValidationError("Signup validation failed.", errors);
  }

  return { name, email, password };
}

function validateLoginInput(input) {
  const errors = [];
  const email = normalizeEmail(input?.email);
  const password = String(input?.password || "");

  if (!email) {
    errors.push("Email is required.");
  } else if (!EMAIL_REGEX.test(email)) {
    errors.push("Email is invalid.");
  }

  if (!password) {
    errors.push("Password is required.");
  }

  if (errors.length > 0) {
    throw new ValidationError("Login validation failed.", errors);
  }

  return { email, password };
}

function validatePasswordRules(password, errors) {
  if (!password) {
    errors.push("Password is required.");
    return;
  }

  if (password.length < 8 || password.length > 128) {
    errors.push("Password must be between 8 and 128 characters.");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter.");
  }
  if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter.");
  }
  if (!/[0-9]/.test(password)) {
    errors.push("Password must contain at least one number.");
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    errors.push("Password must contain at least one special character.");
  }
}

module.exports = {
  validateSignupInput,
  validateLoginInput,
  normalizeEmail
};
