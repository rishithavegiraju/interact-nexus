import { useEffect, useState } from 'react';

// Tiny localStorage-backed state for demo interactions. Values persist in the
// browser only — no backend involved.
export function useDemoState(key: string): [string[], (id: string) => void] {
  const read = (): string[] => {
    try {
      const raw = window.localStorage.getItem(key);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
    } catch {
      return [];
    }
  };

  const [ids, setIds] = useState<string[]>(read);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(ids));
    } catch {
      // storage unavailable (private mode) — demo state just won't persist
    }
  }, [key, ids]);

  const toggle = (id: string) =>
    setIds((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));

  return [ids, toggle];
}
