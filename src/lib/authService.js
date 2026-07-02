const STORAGE_KEYS = {
  users: "gcr_local_users",
  currentUser: "gcr_current_user",
  pendingEmail: "gcr_pending_verification_email",
  pendingCode: "gcr_pending_verification_code",
  resetEmail: "gcr_pending_reset_email",
};

const DEFAULT_CODE = "000000";

const canUseStorage = () => typeof window !== "undefined" && window.localStorage;

const readJson = (key, fallback) => {
  if (!canUseStorage()) return fallback;

  try {
    return JSON.parse(window.localStorage.getItem(key) || JSON.stringify(fallback));
  } catch (error) {
    console.warn("Could not read local auth data", error);
    return fallback;
  }
};

const writeJson = (key, value) => {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
};

const getUsers = () => readJson(STORAGE_KEYS.users, []);
const setUsers = (users) => writeJson(STORAGE_KEYS.users, users);

const sanitizeUser = (user) => {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
};

export const getCurrentUser = () => readJson(STORAGE_KEYS.currentUser, null);

export const login = async ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const user = getUsers().find((item) => item.email === normalizedEmail && item.password === password);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const safeUser = sanitizeUser(user);
  writeJson(STORAGE_KEYS.currentUser, safeUser);
  return safeUser;
};

export const register = async ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getUsers();

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error("An account with that email already exists");
  }

  const user = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    email: normalizedEmail,
    password,
    role: "user",
    verified: false,
    created_at: new Date().toISOString(),
  };

  users.push(user);
  setUsers(users);
  writeJson(STORAGE_KEYS.pendingEmail, normalizedEmail);
  writeJson(STORAGE_KEYS.pendingCode, DEFAULT_CODE);

  return { email: normalizedEmail, verificationCode: DEFAULT_CODE };
};

export const verifyOtp = async ({ email, otpCode }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const pendingEmail = readJson(STORAGE_KEYS.pendingEmail, "");
  const pendingCode = readJson(STORAGE_KEYS.pendingCode, DEFAULT_CODE);

  if (pendingEmail !== normalizedEmail || otpCode !== pendingCode) {
    throw new Error("Invalid verification code");
  }

  const users = getUsers();
  const userIndex = users.findIndex((user) => user.email === normalizedEmail);

  if (userIndex === -1) {
    throw new Error("Account not found");
  }

  users[userIndex] = { ...users[userIndex], verified: true };
  setUsers(users);

  const safeUser = sanitizeUser(users[userIndex]);
  writeJson(STORAGE_KEYS.currentUser, safeUser);
  return safeUser;
};

export const resendOtp = async (email) => {
  writeJson(STORAGE_KEYS.pendingEmail, email.trim().toLowerCase());
  writeJson(STORAGE_KEYS.pendingCode, DEFAULT_CODE);
  return { verificationCode: DEFAULT_CODE };
};

export const resetPasswordRequest = async (email) => {
  const normalizedEmail = email.trim().toLowerCase();
  const exists = getUsers().some((user) => user.email === normalizedEmail);

  if (!exists) {
    throw new Error("No account was found for that email");
  }

  writeJson(STORAGE_KEYS.resetEmail, normalizedEmail);
  return { resetToken: "local-reset" };
};

export const resetPassword = async ({ resetToken, newPassword }) => {
  if (!resetToken) {
    throw new Error("A reset token is required");
  }

  const resetEmail = readJson(STORAGE_KEYS.resetEmail, "");
  const users = getUsers();
  const userIndex = users.findIndex((user) => user.email === resetEmail);

  if (userIndex === -1) {
    throw new Error("No pending reset request was found");
  }

  users[userIndex] = { ...users[userIndex], password: newPassword };
  setUsers(users);
  return sanitizeUser(users[userIndex]);
};

export const loginWithGoogle = async () => {
  throw new Error("Google sign-in needs to be connected to your authentication provider.");
};

export const logout = () => {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(STORAGE_KEYS.currentUser);
};
