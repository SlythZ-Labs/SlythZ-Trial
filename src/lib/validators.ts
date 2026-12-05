/** Small, dependency-free validators shared by the public forms. */

export const isValidEmail = (v: string) =>
  /^[^@\s/]+@[^@\s/]+\.[^@\s/]+$/.test(v.trim());

export const isValidHttpUrl = (v: string) => {
  try {
    const u = new URL(v.trim());
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
};
