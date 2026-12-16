"use client";

import { useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * The visitor's reduced-motion preference, read only after hydration.
 * The server cannot know the preference, so the server render and the first
 * client render both assume motion is allowed; the real value applies right after.
 * This keeps markup identical across hydration.
 */
export function useReduceMotion(): boolean {
  const reduce = useReducedMotion();
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  return hydrated ? Boolean(reduce) : false;
}
