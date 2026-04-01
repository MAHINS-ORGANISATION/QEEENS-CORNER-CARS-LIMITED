import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import type { CartLine } from '@/contexts/cart-context';

export type SavedOrder = {
  id: string;
  reference: string;
  createdAt: string;
  lines: CartLine[];
  orderNotes?: string;
};

type OrdersContextValue = {
  isReady: boolean;
  orders: SavedOrder[];
  addOrder: (o: Omit<SavedOrder, 'id'>) => Promise<void>;
  clearHistory: () => Promise<void>;
};

const OrdersContext = createContext<OrdersContextValue | null>(null);

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [orders, setOrders] = useState<SavedOrder[]>([]);

  useEffect(() => {
    setIsReady(true);
  }, []);

  const addOrder = useCallback(async (o: Omit<SavedOrder, 'id'>) => {
    const id = `ord_${Date.now()}`;
    setOrders((prev) => {
      const next = [{ ...o, id }, ...prev];
      return next;
    });
  }, []);

  const clearHistory = useCallback(async () => {
    setOrders([]);
  }, []);

  const value = useMemo(
    () => ({ isReady, orders, addOrder, clearHistory }),
    [isReady, orders, addOrder, clearHistory],
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error('useOrders must be used within OrdersProvider');
  return ctx;
}
