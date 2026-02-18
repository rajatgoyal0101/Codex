class InMemoryUserStore {
  constructor() {
    this.usersByEmail = new Map();
    this.nextId = 1;
  }

  async findByEmail(email) {
    return this.usersByEmail.get(email) || null;
  }

  async createUser({ name, email, passwordHash }) {
    const user = {
      id: this.nextId++,
      name,
      email,
      passwordHash,
      createdAt: new Date().toISOString()
    };
    this.usersByEmail.set(email, user);
    return user;
  }

  clear() {
    this.usersByEmail.clear();
    this.nextId = 1;
  }
}

module.exports = {
  InMemoryUserStore
};
