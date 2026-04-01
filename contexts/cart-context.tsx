import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type CartLine =
  | { kind: 'vehicle'; id: string; label: string }
  | { kind: 'service'; id: string; label: string };

type CartContextValue = {
  lines: CartLine[];
  addVehicle: (id: string, label: string) => void;
  addService: (id: string, label: string) => void;
  hasVehicle: (id: string) => boolean;
  hasService: (id: string) => boolean;
  removeLine: (index: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const addVehicle = useCallback((id: string, label: string) => {
    setLines((prev) => {
      if (prev.some((l) => l.kind === 'vehicle' && l.id === id)) return prev;
      return [...prev, { kind: 'vehicle', id, label }];
    });
  }, []);

  const addService = useCallback((id: string, label: string) => {
    setLines((prev) => {
      if (prev.some((l) => l.kind === 'service' && l.id === id)) return prev;
      return [...prev, { kind: 'service', id, label }];
    });
  }, []);

  const hasVehicle = useCallback(
    (id: string) => lines.some((l) => l.kind === 'vehicle' && l.id === id),
    [lines],
  );

  const hasService = useCallback(
    (id: string) => lines.some((l) => l.kind === 'service' && l.id === id),
    [lines],
  );

  const removeLine = useCallback((index: number) => {
    setLines((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({ lines, addVehicle, addService, hasVehicle, hasService, removeLine, clear }),
    [lines, addVehicle, addService, hasVehicle, hasService, removeLine, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
