/** Joins class names, dropping falsy values. Tiny on purpose: no runtime dependency. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
