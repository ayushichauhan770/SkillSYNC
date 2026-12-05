/**
 * Browser storage boundary.
 * Replace these helpers with API calls when the Express backend is ready.
 * Passwords must never be stored this way in a real deployment.
 */

const memory = new Map();

function canUse(store) {
  try {
    const key = "__skillsync_probe__";
    store.setItem(key, "1");
    store.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

function adapter(store, prefix) {
  const enabled = typeof store !== "undefined" && canUse(store);
  return {
    get(key) {
      const id = `${prefix}:${key}`;
      if (!enabled) return memory.has(id) ? memory.get(id) : null;
      return store.getItem(key);
    },
    set(key, value) {
      const id = `${prefix}:${key}`;
      if (!enabled) {
        memory.set(id, value);
        return;
      }
      store.setItem(key, value);
    },
    remove(key) {
      const id = `${prefix}:${key}`;
      if (!enabled) {
        memory.delete(id);
        return;
      }
      store.removeItem(key);
    },
  };
}

export const localStore = adapter(globalThis.localStorage, "local");
export const sessionStore = adapter(globalThis.sessionStorage, "session");

export function readJson(store, key, fallback) {
  const raw = store.get(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJson(store, key, value) {
  store.set(key, JSON.stringify(value));
}
