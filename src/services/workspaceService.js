/**
 * Simulated student workspace.
 * Replace load/save with GET and PUT /api/workspace when the API exists.
 */
import { createDemoWorkspace, createEmptyWorkspace } from "../data/sampleProfile";
import { localStore, readJson, writeJson } from "./storage";

const keyFor = (email) => `skillsync.workspace.${email}`;

export function loadWorkspace(email) {
  const saved = readJson(localStore, keyFor(email), null);
  if (!saved || saved.version !== 1) return createEmptyWorkspace();
  return saved;
}

export function saveWorkspace(email, workspace) {
  writeJson(localStore, keyFor(email), workspace);
}

export function seedDemoIfEmpty(email) {
  const existing = readJson(localStore, keyFor(email), null);
  if (existing?.analysisReady) return existing;
  const seeded = createDemoWorkspace();
  writeJson(localStore, keyFor(email), seeded);
  return seeded;
}
