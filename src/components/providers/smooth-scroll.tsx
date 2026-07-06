"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let frame = 0;
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    // Anchor links -> smooth scroll via Lenis
    function onClick(e: MouseEvent) {
      const target = (e.target as HTMLElement)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!target) return;
      const id = target.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -90 });
      }
    }
    document.addEventListener("click", onClick);

    // Allow native scrolling inside nested scroll containers (chat, drawers, etc.)
    // by pausing Lenis while the pointer/touch is over opted-in elements.
    let lockDepth = 0;
    const lockSelector = "[data-lenis-lock]";

    const lock = () => {
      lockDepth += 1;
      if (lockDepth === 1) lenis.stop();
    };

    const unlock = () => {
      lockDepth = Math.max(0, lockDepth - 1);
      if (lockDepth === 0) lenis.start();
    };

    function asElement(target: EventTarget | null): Element | null {
      if (!target) return null;
      if (target instanceof Element) return target;
      if (target instanceof Node) return target.parentElement;
      return null;
    }

    function lockFromTarget(target: EventTarget | null) {
      const el = asElement(target)?.closest(lockSelector);
      if (el) lock();
    }

    function unlockFromTarget(target: EventTarget | null) {
      const el = asElement(target)?.closest(lockSelector);
      if (el) unlock();
    }

    const onTouchStart = (e: Event) => lockFromTarget(e.target);
    const onTouchEnd = (e: Event) => unlockFromTarget(e.target);
    const onTouchCancel = (e: Event) => unlockFromTarget(e.target);
    const onWheel = (e: Event) => {
      if (asElement(e.target)?.closest(lockSelector)) {
        if (lockDepth === 0) lock();
      } else if (lockDepth > 0) {
        lockDepth = 1;
        unlock();
      }
    };

    document.addEventListener("touchstart", onTouchStart, {
      passive: true,
      capture: true,
    });
    document.addEventListener("touchend", onTouchEnd, true);
    document.addEventListener("touchcancel", onTouchCancel, true);
    document.addEventListener("wheel", onWheel, { passive: true, capture: true });

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick);
      document.removeEventListener("touchstart", onTouchStart, true);
      document.removeEventListener("touchend", onTouchEnd, true);
      document.removeEventListener("touchcancel", onTouchCancel, true);
      document.removeEventListener("wheel", onWheel, true);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
