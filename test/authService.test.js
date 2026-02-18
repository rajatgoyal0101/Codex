const test = require("node:test");
const assert = require("node:assert/strict");
const {
  AuthService,
  InMemoryUserStore,
  AuthenticationError,
  ConflictError
} = require("../src/auth");

function makeService() {
  const store = new InMemoryUserStore();
  return new AuthService({ userStore: store });
}

test("signup creates user and returns session token", async () => {
  const service = makeService();
  const result = await service.signup({
    name: "Jane Doe",
    email: "jane@example.com",
    password: "Strong@123"
  });

  assert.ok(result.token);
  assert.equal(result.user.email, "jane@example.com");
  assert.ok(service.getSession(result.token));
});

test("signup with duplicate email throws conflict error", async () => {
  const service = makeService();
  await service.signup({
    name: "Jane Doe",
    email: "jane@example.com",
    password: "Strong@123"
  });

  await assert.rejects(
    () =>
      service.signup({
        name: "Another",
        email: "jane@example.com",
        password: "Strong@123"
      }),
    ConflictError
  );
});

test("login returns token for valid credentials", async () => {
  const service = makeService();
  await service.signup({
    name: "Jane Doe",
    email: "jane@example.com",
    password: "Strong@123"
  });

  const loginResult = await service.login({
    email: "jane@example.com",
    password: "Strong@123"
  });

  assert.ok(loginResult.token);
  assert.equal(loginResult.user.name, "Jane Doe");
});

test("login fails for wrong password", async () => {
  const service = makeService();
  await service.signup({
    name: "Jane Doe",
    email: "jane@example.com",
    password: "Strong@123"
  });

  await assert.rejects(
    () => service.login({ email: "jane@example.com", password: "Wrong@123" }),
    AuthenticationError
  );
});
