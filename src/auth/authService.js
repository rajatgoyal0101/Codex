const crypto = require("node:crypto");
const { AuthenticationError, ConflictError } = require("./errors");
const { validateSignupInput, validateLoginInput } = require("./validation");
const { hashPassword, verifyPassword } = require("./password");

class AuthService {
  constructor({ userStore }) {
    this.userStore = userStore;
    this.sessions = new Map();
  }

  async signup(input) {
    const validated = validateSignupInput(input);
    const existingUser = await this.userStore.findByEmail(validated.email);
    if (existingUser) {
      throw new ConflictError("An account with this email already exists.");
    }

    const passwordHash = await hashPassword(validated.password);
    const createdUser = await this.userStore.createUser({
      name: validated.name,
      email: validated.email,
      passwordHash
    });

    return this.issueSession(createdUser);
  }

  async login(input) {
    const validated = validateLoginInput(input);
    const user = await this.userStore.findByEmail(validated.email);

    if (!user) {
      throw new AuthenticationError("Invalid email or password.");
    }

    const validPassword = await verifyPassword(validated.password, user.passwordHash);
    if (!validPassword) {
      throw new AuthenticationError("Invalid email or password.");
    }

    return this.issueSession(user);
  }

  issueSession(user) {
    const token = crypto.randomBytes(24).toString("hex");
    const session = {
      token,
      userId: user.id,
      createdAt: new Date().toISOString()
    };
    this.sessions.set(token, session);

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    };
  }

  getSession(token) {
    return this.sessions.get(token) || null;
  }
}

module.exports = {
  AuthService
};
