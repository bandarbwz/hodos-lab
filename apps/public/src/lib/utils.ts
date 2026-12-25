/**
 * @file apps/public/src/lib/utils.ts
 * @description Class-name concatenation helper used by UI primitives.
 */
export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}
