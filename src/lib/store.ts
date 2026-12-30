import { useSyncExternalStore } from 'react';
import type { Lang, User } from '../types';
import { lessonById } from '../data/curriculum';
import { newUser } from './progress';

/**
 * Everything is saved on this device, in the browser's own storage.
 * There is no server, so nothing about the learner leaves the device.
 */
const PREFIX = 'bitbybit:';
const ACCOUNTS = `${PREFIX}accounts`;
const SESSION = `${PREFIX}session`;
const userKey = (id: string) => `${PREFIX}user:${id}`;

export interface Account {
  id: string;
  name: string;
  salt?: string;
  hash?: string;
}
interface State {
  accounts: Account[];
  user: User | null;
  /** True when the browser refuses to save. */
  notSaving: boolean;
}

/** Holds changes only while the browser refuses to save them. */
const unsaved = new Map<string, string>();

function read(key: string): unknown {
  try {
    const raw = unsaved.get(key) ?? localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function write(key: string, value: unknown) {
  const raw = JSON.stringify(value);
  try {
    localStorage.setItem(key, raw);
    unsaved.delete(key);
  } catch {
    unsaved.set(key, raw);
  }
}
function erase(key: string) {
  unsaved.delete(key);
  try {
    localStorage.removeItem(key);
  } catch {
    // Storage is blocked, so there is nothing to erase.
  }
}

/** Fills in anything that an older or damaged save does not have. */
export function repair(raw: unknown): User | null {
  if (!raw || typeof raw !== 'object') return null;
  const saved = raw as Partial<User>;
  if (typeof saved.id !== 'string' || typeof saved.name !== 'string') return null;
  const user = newUser(saved.id, saved.name, 'en');
  const settings = user.settings;
  const out = user as unknown as Record<string, unknown>;
  for (const [key, normal] of Object.entries(user)) {
    const value = (saved as Record<string, unknown>)[key];
    if (value && typeof value === typeof normal && Array.isArray(value) === Array.isArray(normal)) out[key] = value;
  }
  user.settings = { ...settings, ...user.settings };
  if (!['en', 'es', 'tl', 'pt', 'fr', 'id', 'ar'].includes(user.lang)) user.lang = 'en';
  if (![1, 2, 3, 4, 5, 6].includes(user.startLevel)) user.startLevel = 1;
  user.lessons = Object.fromEntries(Object.entries(user.lessons).filter(([id]) => lessonById.has(id)));
  user.mistakes = user.mistakes.filter((m) => m?.q?.id && m.q.answer);
  return user;
}

function load(): State {
  const saved = read(ACCOUNTS);
  const accounts = Array.isArray(saved) ? (saved as Account[]) : [];
  const id = read(SESSION);
  const user = typeof id === 'string' && accounts.some((a) => a.id === id) ? repair(read(userKey(id))) : null;
  return { accounts, user, notSaving: unsaved.size > 0 };
}
let state = load();
const listeners = new Set<() => void>();
function set(next: Partial<State>) {
  state = { ...state, ...next, notSaving: unsaved.size > 0 };
  listeners.forEach((f) => f());
}
if (typeof window !== 'undefined') {
  // Keeps two open tabs in step.
  window.addEventListener('storage', (e) => {
    if (e.key === null || e.key.startsWith(PREFIX)) set(load());
  });
}

export const getState = () => state;
function subscribe(f: () => void) {
  listeners.add(f);
  return () => void listeners.delete(f);
}
export const useStore = (): State => useSyncExternalStore(subscribe, getState);

/** The learner who is logged in. Pages that use this are only shown after login. */
export function useUser(): User {
  const { user } = useStore();
  if (!user) throw new Error('No learner is logged in');
  return user;
}
export function update(change: (draft: User) => void) {
  if (!state.user) return;
  const draft = structuredClone(state.user);
  change(draft);
  write(userKey(draft.id), draft);
  set({ user: draft });
}

/* ---------- Accounts ---------- */

const hex = (bytes: Uint8Array) => [...bytes].map((x) => x.toString(16).padStart(2, '0')).join('');
const newId = () => hex(crypto.getRandomValues(new Uint8Array(8)));

/** Browsers only allow password hashing on secure pages: https, localhost or a file on this device. */
export const canUsePassword = typeof crypto !== 'undefined' && !!crypto.subtle;

async function hashPassword(password: string, salt: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 210_000 },
    key,
    256,
  );
  return hex(new Uint8Array(bits));
}

export type AccountError = 'nameEmpty' | 'nameTaken' | 'wrongPassword' | 'notFound';

const sameName = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

export async function signUp(name: string, lang: Lang, password: string): Promise<AccountError | null> {
  const clean = name.trim();
  if (!clean) return 'nameEmpty';
  if (state.accounts.some((a) => sameName(a.name, clean))) return 'nameTaken';
  const account: Account = { id: newId(), name: clean };
  if (password) {
    account.salt = newId();
    account.hash = await hashPassword(password, account.salt);
  }
  const user = newUser(account.id, clean, lang);
  const accounts = [...state.accounts, account];
  write(userKey(user.id), user);
  write(ACCOUNTS, accounts);
  write(SESSION, user.id);
  set({ accounts, user });
  return null;
}
export async function logIn(id: string, password: string): Promise<AccountError | null> {
  const account = state.accounts.find((a) => a.id === id);
  if (!account) return 'notFound';
  if (account.hash && (await hashPassword(password, account.salt ?? '')) !== account.hash) return 'wrongPassword';
  const user = repair(read(userKey(id))) ?? newUser(id, account.name, 'en');
  write(SESSION, id);
  set({ user });
  return null;
}
export function logOut() {
  erase(SESSION);
  set({ user: null });
}
export function rename(name: string): AccountError | null {
  const clean = name.trim();
  const me = state.user?.id;
  if (!clean) return 'nameEmpty';
  if (state.accounts.some((a) => a.id !== me && sameName(a.name, clean))) return 'nameTaken';
  const accounts = state.accounts.map((a) => (a.id === me ? { ...a, name: clean } : a));
  write(ACCOUNTS, accounts);
  set({ accounts });
  update((u) => {
    u.name = clean;
  });
  return null;
}
export function deleteAccount() {
  const id = state.user?.id;
  if (!id) return;
  const accounts = state.accounts.filter((a) => a.id !== id);
  erase(userKey(id));
  erase(SESSION);
  write(ACCOUNTS, accounts);
  set({ accounts, user: null });
}
/** Replaces this learner's progress with a saved copy. */
export function restore(text: string): boolean {
  let copy: User | null = null;
  try {
    copy = repair(JSON.parse(text));
  } catch {
    return false;
  }
  if (!copy || !state.user) return false;
  const { id, name } = state.user;
  const user = { ...copy, id, name };
  write(userKey(id), user);
  set({ user });
  return true;
}
