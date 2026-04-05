"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/**
 * Intersection Observer hook for scroll-triggered animations.
 * Elements are revealed once and stay revealed.
 */
export function useScrollReveal(
  threshold = 0.15,
  rootMargin = "0px 0px -50px 0px"
) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
        observer.unobserve(el);
      }
    }, { threshold, rootMargin });

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, revealed };
}

/**
 * Counter animation hook.
 * Counts from 0 to target value when triggered.
 */
export function useCounterAnimation(target: number, duration = 1500, trigger = false) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!trigger || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = performance.now();

    function update(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }, [trigger, target, duration]);

  return count;
}

/**
 * Stagger children reveal hook.
 * Returns a function to get delay for each child index.
 */
export function useStaggerDelay(baseDelay = 100) {
  return useCallback(
    (index: number) => ({
      transitionDelay: `${index * baseDelay}ms`,
    }),
    [baseDelay]
  );
}

/**
 * Body scroll lock hook for mobile nav overlay.
 */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (locked) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        document.body.style.overflow = "";
        window.scrollTo(0, scrollY);
      };
    }
  }, [locked]);
}
