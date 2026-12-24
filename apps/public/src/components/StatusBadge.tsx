/**
 * @file apps/public/src/components/StatusBadge.tsx
 * @description
 * Renders the public-facing publishing status indicator.
 * - `published`:   No extra badge required.
 * - `coming_soon`: Displays a "Coming Soon" pill badge.
 * - `draft`:       Never reaches public components (filtered in `contentService.ts`).
 */
import React from "react";
import { Clock } from "lucide-react";
import type { PublishStatus } from "@hodos/shared";

export function StatusBadge({ status }: { status: PublishStatus }) {
  if (status !== "coming_soon") return null;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-copper/40 bg-copper/15 px-3 py-1 text-xs font-semibold text-burgundy">
      <Clock className="h-3.5 w-3.5 text-copper" />
      Coming Soon
    </span>
  );
}
