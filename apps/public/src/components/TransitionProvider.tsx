/**
 * @file apps/public/src/components/TransitionProvider.tsx
 * @description
 * Global page-transition context wrapping the Public Website.
 * Exposes `navigateWithTransition(href, label, event)` so any navigation click
 * (Navbar MENU, Footer, CTAs) triggers the HODOS LAB equilateral triangle wave
 * from the click origin, displays the destination page name, navigates via
 * Next.js App Router, and uncovers the new page smoothly.
 */
"use client";

import React, { createContext, useContext, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  TriangleTransition,
  type TriangleTransitionHandle,
} from "@/components/ui/triangle-transition";

interface TransitionContextValue {
  navigateWithTransition: (
    href: string,
    label: string,
    event?: React.MouseEvent<HTMLElement>,
    onSwap?: () => void
  ) => void;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateWithTransition: () => {},
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const transitionRef = useRef<TriangleTransitionHandle>(null);
  const pendingResolveRef = useRef<(() => void) | null>(null);

  // Resolve pending route-swap promise as soon as Next.js updates pathname
  useEffect(() => {
    if (pendingResolveRef.current) {
      pendingResolveRef.current();
      pendingResolveRef.current = null;
    }
  }, [pathname]);

  function navigateWithTransition(
    href: string,
    label: string,
    event?: React.MouseEvent<HTMLElement>,
    onSwap?: () => void
  ) {
    // Allow modified clicks (new tab, etc.) to behave natively
    if (
      event &&
      (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    ) {
      return;
    }

    if (event) {
      event.preventDefault();
    }

    const targetPath = href.split("#")[0] || "/";
    if (targetPath === pathname) {
      onSwap?.();
      return;
    }

    const x = event?.clientX;
    const y = event?.clientY;

    transitionRef.current?.run(
      () =>
        new Promise<void>((resolve) => {
          onSwap?.();
          pendingResolveRef.current = resolve;
          router.push(href);
          // Safety fallback in case pathname resolves asynchronously
          window.setTimeout(() => {
            if (pendingResolveRef.current) {
              pendingResolveRef.current();
              pendingResolveRef.current = null;
            }
          }, 320);
        }),
      { x, y, label }
    );
  }

  return (
    <TransitionContext.Provider value={{ navigateWithTransition }}>
      {children}
      <TriangleTransition ref={transitionRef} tiles={10} duration={500} />
    </TransitionContext.Provider>
  );
}
