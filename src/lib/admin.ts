/**
 * Admin allowlist (client side).
 *
 * IMPORTANT: this list is only a UX guard. The real enforcement is in
 * `firestore.rules` (function `isAdmin()`), which must contain the SAME emails.
 * Change both places together, then run: firebase deploy --only firestore:rules
 */
export const ADMIN_EMAILS: string[] = [
  "slythz@outlook.com", // <-- replace with the real admin account email(s)
];

export const isAdminEmail = (email?: string | null): boolean => {
  if (!email) return false;
  const e = email.trim().toLowerCase();
  return ADMIN_EMAILS.some(
    (a) => a.trim().toLowerCase() === e && !a.startsWith("REPLACE_WITH"),
  );
};
