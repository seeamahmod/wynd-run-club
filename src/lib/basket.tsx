import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { kitItems } from "../data/kit";
import { bySlug } from "../data/types";

export type Line = { slug: string; size: string; quantity: number };
type Basket = {
  lines: Line[];
  /** False on the server and in the first render, so the HTML matches */
  ready: boolean;
  count: number;
  total: number;
  add: (slug: string, size: string, quantity: number) => void;
  setQuantity: (line: Line, quantity: number) => void;
  clear: () => void;
};

const KEY = "wynd-basket";
export const MAX_EACH = 9;
const BasketContext = createContext<Basket | null>(null);

/** Only lines that still match the shop are kept. */
function read(): Line[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((l: Line) => bySlug(kitItems, l?.slug)?.sizes.includes(l.size) && Number.isInteger(l.quantity) && l.quantity > 0)
      .map(({ slug, size, quantity }: Line) => ({ slug, size, quantity: Math.min(MAX_EACH, quantity) }));
  } catch {
    return [];
  }
}

const same = (a: Line, b: Line) => a.slug === b.slug && a.size === b.size;

export function BasketProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLines(read());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      // Private windows may refuse storage; the basket then lasts until the page closes.
    }
  }, [lines, ready]);

  const add = useCallback((slug: string, size: string, quantity: number) => {
    const line = { slug, size, quantity };
    setLines((now) =>
      now.some((l) => same(l, line)) ? now.map((l) => (same(l, line) ? { ...l, quantity: Math.min(MAX_EACH, l.quantity + quantity) } : l)) : [...now, line],
    );
  }, []);

  const setQuantity = useCallback((line: Line, quantity: number) => {
    setLines((now) => (quantity < 1 ? now.filter((l) => !same(l, line)) : now.map((l) => (same(l, line) ? { ...l, quantity } : l))));
  }, []);

  const value = useMemo<Basket>(
    () => ({
      lines,
      ready,
      add,
      setQuantity,
      clear: () => setLines([]),
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      total: lines.reduce((sum, l) => sum + l.quantity * (bySlug(kitItems, l.slug)?.price ?? 0), 0),
    }),
    [lines, ready, add, setQuantity],
  );
  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}

export function useBasket() {
  const basket = useContext(BasketContext);
  if (!basket) throw new Error("useBasket needs a BasketProvider");
  return basket;
}
