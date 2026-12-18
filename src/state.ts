import { createContext, useContext, useState } from "react";
import type { Lang } from "./data/profile";
export const Language = createContext<Lang>("pt-BR");
export function useLanguage() {
  return useContext(Language);
}
export function usePreference<T extends string>(
  key: string,
  fallback: T,
  alternative: T,
) {
  const [value, set] = useState<T>(() => {
    try {
      if (localStorage.getItem(key) === alternative) return alternative;
    } catch {
      /* private storage */
    }
    return fallback;
  });
  return [
    value,
    (v: T) => {
      set(v);
      try {
        localStorage.setItem(key, v);
      } catch {
        /* keep in memory */
      }
    },
  ] as const;
}
