const PATTERN = /^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])$/;

const RESERVED = new Set([
  "admin", "api", "app", "auth", "dashboard", "editor",
  "help", "login", "mail", "support", "www",
]);

export type UsernameError = "invalid" | "reserved" | null;

/** Format and reserved-name check. Uniqueness is enforced by the database. */
export function checkUsername(input: string): UsernameError {
  const value = input.trim().toLowerCase();
  if (!PATTERN.test(value)) return "invalid";
  if (RESERVED.has(value)) return "reserved";
  return null;
}
