const test = require("node:test");
const assert = require("node:assert/strict");
const { validateSignupInput, validateLoginInput, ValidationError } = require("../src/auth");

test("validateSignupInput accepts valid payload and normalizes fields", () => {
  const result = validateSignupInput({
    name: "  Rajat Goyal ",
    email: " TEST@Example.COM ",
    password: "Strong@123"
  });

  assert.deepEqual(result, {
    name: "Rajat Goyal",
    email: "test@example.com",
    password: "Strong@123"
  });
});

test("validateSignupInput rejects weak password", () => {
  assert.throws(
    () =>
      validateSignupInput({
        name: "User",
        email: "user@example.com",
        password: "weak"
      }),
    (error) => {
      assert.equal(error instanceof ValidationError, true);
      assert.equal(error.details.length > 0, true);
      return true;
    }
  );
});

test("validateLoginInput rejects invalid email", () => {
  assert.throws(
    () => validateLoginInput({ email: "bad-email", password: "Strong@123" }),
    ValidationError
  );
});
