"use client";

/**
 * @file apps/public/src/components/ui/timeline-utils/i18n.ts
 * @description Lightweight localization helpers for the Timeline primitive.
 */
export function useLocale(): { locale: string | undefined } {
  return { locale: undefined };
}

export function useMessages<T extends Record<string, string>>(
  _namespace: string,
  defaults: T,
  overrides?: Partial<T>,
): (key: keyof T) => string {
  return (key) => overrides?.[key] ?? defaults[key];
}
