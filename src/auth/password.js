const crypto = require("node:crypto");
const { promisify } = require("node:util");

const scrypt = promisify(crypto.scrypt);

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hashBuffer = await scrypt(password, salt, 64);
  return `${salt}:${hashBuffer.toString("hex")}`;
}

async function verifyPassword(password, storedValue) {
  const [salt, storedHash] = String(storedValue || "").split(":");
  if (!salt || !storedHash) {
    return false;
  }

  const hashBuffer = await scrypt(password, salt, 64);
  const storedBuffer = Buffer.from(storedHash, "hex");
  if (storedBuffer.length !== hashBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(storedBuffer, hashBuffer);
}

module.exports = {
  hashPassword,
  verifyPassword
};
