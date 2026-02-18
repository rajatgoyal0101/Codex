# Authentication Module

Complete user authentication module with:
- Signup
- Login
- Input validation
- Unit tests

## Structure

- `/Users/rajatgoyal/Codex/src/auth/validation.js`: Signup/login input validation and normalization.
- `/Users/rajatgoyal/Codex/src/auth/password.js`: Password hashing and verification via `crypto.scrypt`.
- `/Users/rajatgoyal/Codex/src/auth/userStore.js`: In-memory user repository.
- `/Users/rajatgoyal/Codex/src/auth/authService.js`: Signup/login flows and session token issuance.
- `/Users/rajatgoyal/Codex/src/auth/errors.js`: Domain-specific error classes.
- `/Users/rajatgoyal/Codex/test/*.test.js`: Unit tests with Node's built-in `node:test`.

## Run Tests

```bash
npm test
```

## Quick Usage

```js
const { AuthService, InMemoryUserStore } = require("./src/auth");

const authService = new AuthService({ userStore: new InMemoryUserStore() });

async function run() {
  const signupResult = await authService.signup({
    name: "Jane Doe",
    email: "jane@example.com",
    password: "Strong@123"
  });

  const loginResult = await authService.login({
    email: "jane@example.com",
    password: "Strong@123"
  });

  console.log(signupResult, loginResult);
}

run();
```
