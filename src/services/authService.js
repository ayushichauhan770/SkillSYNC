/**
 * Simulated accounts for the frontend demo.
 * Users live in localStorage. Swap this module for POST /api/auth/* later.
 */
import { DEMO_ACCOUNT } from "../data/sampleProfile";
import { localStore, readJson, sessionStore, writeJson } from "./storage";

const USERS_KEY = "skillsync.users";
const SESSION_KEY = "skillsync.session";

function users() {
  return readJson(localStore, USERS_KEY, []);
}

function saveUsers(list) {
  writeJson(localStore, USERS_KEY, list);
}

function publicUser(record) {
  if (!record) return null;
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    createdAt: record.createdAt,
  };
}

export function currentUser() {
  const session = readJson(sessionStore, SESSION_KEY, null) || readJson(localStore, SESSION_KEY, null);
  if (!session?.email) return null;
  const record = users().find((user) => user.email === session.email);
  return publicUser(record);
}

function persistSession(email, remember) {
  sessionStore.remove(SESSION_KEY);
  localStore.remove(SESSION_KEY);
  const payload = { email };
  if (remember) writeJson(localStore, SESSION_KEY, payload);
  else writeJson(sessionStore, SESSION_KEY, payload);
}

export function signup({ name, email, password }) {
  const normalized = email.trim().toLowerCase();
  const list = users();
  if (list.some((user) => user.email === normalized)) {
    return { ok: false, error: "An account with this email already exists in this browser." };
  }
  const record = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalized,
    password,
    createdAt: Date.now(),
  };
  saveUsers([...list, record]);
  persistSession(record.email, true);
  return { ok: true, user: publicUser(record) };
}

export function login({ email, password, remember }) {
  const normalized = email.trim().toLowerCase();
  const record = users().find((user) => user.email === normalized);
  if (!record || record.password !== password) {
    return { ok: false, error: "Email or password does not match an account in this browser." };
  }
  persistSession(record.email, remember);
  return { ok: true, user: publicUser(record) };
}

export function logout() {
  sessionStore.remove(SESSION_KEY);
  localStore.remove(SESSION_KEY);
}

export function updateName(email, name) {
  const list = users().map((user) => (user.email === email ? { ...user, name: name.trim() } : user));
  saveUsers(list);
  return publicUser(list.find((user) => user.email === email));
}

export function changePassword(email, currentPassword, nextPassword) {
  const list = users();
  const record = list.find((user) => user.email === email);
  if (!record || record.password !== currentPassword) {
    return { ok: false, error: "Current password does not match." };
  }
  record.password = nextPassword;
  saveUsers(list.map((user) => (user.email === email ? record : user)));
  return { ok: true };
}

export function ensureDemoUser() {
  const list = users();
  const email = DEMO_ACCOUNT.email.toLowerCase();
  if (list.some((user) => user.email === email)) return;
  saveUsers([
    ...list,
    {
      id: "demo-user",
      name: DEMO_ACCOUNT.name,
      email,
      password: DEMO_ACCOUNT.password,
      createdAt: Date.now(),
    },
  ]);
}
