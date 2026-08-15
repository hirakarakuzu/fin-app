/* ---------------------------------- Yerel Depolama Anahtarları ---------------------------------- */

const USERS_KEY = "fin_users_v1";
const SESSION_KEY = "fin_session_v1";
const DATA_PREFIX = "fin_data_v1_";

/* ---------------------------------- Şifre Karma (Hash) ---------------------------------- */
// Tarayıcının yerleşik Web Crypto API'si ile SHA-256 kullanılır.
// Şifreler hiçbir zaman düz metin olarak saklanmaz.

export async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/* ---------------------------------- Kullanıcı Deposu ---------------------------------- */

function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUserByEmail(email) {
  return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function registerUser({ name, email, password }) {
  if (!name || !name.trim()) throw new Error("Lütfen adınızı girin.");
  if (!email || !EMAIL_RE.test(email)) throw new Error("Lütfen geçerli bir e-posta adresi girin.");
  if (!password || password.length < 6) throw new Error("Şifre en az 6 karakter olmalıdır.");
  if (findUserByEmail(email)) throw new Error("Bu e-posta adresiyle zaten bir hesap var.");

  const passwordHash = await hashPassword(password);
  const user = {
    id: (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    passwordHash,
    createdAt: new Date().toISOString(),
  };
  const users = getUsers();
  users.push(user);
  saveUsers(users);
  return sanitizeUser(user);
}

export async function loginUser({ email, password }) {
  const user = findUserByEmail(email);
  if (!user) throw new Error("E-posta veya şifre hatalı.");
  const passwordHash = await hashPassword(password);
  if (passwordHash !== user.passwordHash) throw new Error("E-posta veya şifre hatalı.");
  return sanitizeUser(user);
}

export async function updateUserProfile(userId, { name, email }) {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) throw new Error("Kullanıcı bulunamadı.");
  if (!name || !name.trim()) throw new Error("Lütfen adınızı girin.");
  if (!email || !EMAIL_RE.test(email)) throw new Error("Lütfen geçerli bir e-posta adresi girin.");
  const clash = users.find((u) => u.id !== userId && u.email.toLowerCase() === email.toLowerCase());
  if (clash) throw new Error("Bu e-posta adresi başka bir hesapta kullanılıyor.");
  users[idx] = { ...users[idx], name: name.trim(), email: email.trim().toLowerCase() };
  saveUsers(users);
  return sanitizeUser(users[idx]);
}

export async function changeUserPassword(userId, { currentPassword, newPassword }) {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) throw new Error("Kullanıcı bulunamadı.");
  const currentHash = await hashPassword(currentPassword);
  if (currentHash !== users[idx].passwordHash) throw new Error("Mevcut şifreniz hatalı.");
  if (!newPassword || newPassword.length < 6) throw new Error("Yeni şifre en az 6 karakter olmalıdır.");
  users[idx] = { ...users[idx], passwordHash: await hashPassword(newPassword) };
  saveUsers(users);
  return true;
}

function sanitizeUser(user) {
  const { passwordHash, ...rest } = user;
  return rest;
}

/* ---------------------------------- Oturum ---------------------------------- */

export function getSession() {
  const userId = localStorage.getItem(SESSION_KEY);
  if (!userId) return null;
  const user = getUsers().find((u) => u.id === userId);
  return user ? sanitizeUser(user) : null;
}

export function setSession(userId) {
  localStorage.setItem(SESSION_KEY, userId);
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

/* ---------------------------------- Kullanıcıya Özel Finans Verisi ---------------------------------- */
// Her kullanıcının verisi kendi id'siyle ayrı bir anahtarda tutulur;
// böylece kullanıcılar birbirinin verisini göremez.

export function getUserData(userId) {
  try {
    const raw = localStorage.getItem(DATA_PREFIX + userId);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setUserData(userId, data) {
  localStorage.setItem(DATA_PREFIX + userId, JSON.stringify(data));
}