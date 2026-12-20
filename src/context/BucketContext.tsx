"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { BucketItem, Product } from "@/types/catalog";

const STORAGE_KEY = "truly-m-bucket-v1";
const EMPTY_ITEMS: BucketItem[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined = undefined;
let cachedSnapshot: BucketItem[] = EMPTY_ITEMS;

function sanitizeItems(parsed: unknown): BucketItem[] {
  if (!Array.isArray(parsed)) return EMPTY_ITEMS;
  return parsed.filter(
    (entry): entry is BucketItem =>
      Boolean(entry) &&
      typeof entry === "object" &&
      Boolean((entry as BucketItem).product) &&
      typeof (entry as BucketItem).product.id === "string" &&
      typeof (entry as BucketItem).quantity === "number" &&
      (entry as BucketItem).quantity > 0
  );
}

function getBucketSnapshot(): BucketItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedSnapshot;
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = EMPTY_ITEMS;
      return cachedSnapshot;
    }
    cachedSnapshot = sanitizeItems(JSON.parse(raw));
    return cachedSnapshot;
  } catch {
    cachedSnapshot = EMPTY_ITEMS;
    return cachedSnapshot;
  }
}

function getServerSnapshot(): BucketItem[] {
  return EMPTY_ITEMS;
}

function subscribeBucket(callback: () => void): () => void {
  listeners.add(callback);
  if (typeof window === "undefined") {
    return () => {
      listeners.delete(callback);
    };
  }
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cachedRaw = undefined;
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function updateStoredBucket(
  updater: (prev: BucketItem[]) => BucketItem[]
): void {
  const prev = getBucketSnapshot();
  const next = updater(prev);
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedSnapshot = next;
  } catch {
    cachedSnapshot = next;
  }
  listeners.forEach((listener) => listener());
}

const emptySubscribe = () => () => {};

interface BucketContextValue {
  items: BucketItem[];
  isDrawerOpen: boolean;
  totalStyles: number;
  totalUnits: number;
  hydrated: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, quantity?: number, note?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateItemNote: (productId: string, note: string) => void;
  clearBucket: () => void;
  isInBucket: (productId: string) => boolean;
  getItemQuantity: (productId: string) => number;
}

const BucketContext = createContext<BucketContextValue | null>(null);

export function BucketProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeBucket,
    getBucketSnapshot,
    getServerSnapshot
  );
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (product: Product, quantity = 1, note?: string) => {
      const safeQty = Math.max(1, Math.floor(quantity) || 1);
      updateStoredBucket((prev) => {
        const existingIndex = prev.findIndex(
          (entry) => entry.product.id === product.id
        );
        if (existingIndex === -1) {
          return [...prev, { product, quantity: safeQty, note: note?.trim() }];
        }
        return prev.map((entry, idx) =>
          idx === existingIndex
            ? {
                ...entry,
                quantity: entry.quantity + safeQty,
                note: note?.trim() ? note.trim() : entry.note,
              }
            : entry
        );
      });
    },
    []
  );

  const removeItem = useCallback((productId: string) => {
    updateStoredBucket((prev) =>
      prev.filter((entry) => entry.product.id !== productId)
    );
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const safeQty = Math.max(1, Math.floor(quantity) || 1);
    updateStoredBucket((prev) =>
      prev.map((entry) =>
        entry.product.id === productId ? { ...entry, quantity: safeQty } : entry
      )
    );
  }, []);

  const updateItemNote = useCallback((productId: string, note: string) => {
    updateStoredBucket((prev) =>
      prev.map((entry) =>
        entry.product.id === productId ? { ...entry, note } : entry
      )
    );
  }, []);

  const clearBucket = useCallback(() => {
    updateStoredBucket(() => EMPTY_ITEMS);
  }, []);

  const isInBucket = useCallback(
    (productId: string) =>
      items.some((entry) => entry.product.id === productId),
    [items]
  );

  const getItemQuantity = useCallback(
    (productId: string) =>
      items.find((entry) => entry.product.id === productId)?.quantity ?? 0,
    [items]
  );

  const totalStyles = items.length;
  const totalUnits = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const value = useMemo<BucketContextValue>(
    () => ({
      items,
      isDrawerOpen,
      totalStyles,
      totalUnits,
      hydrated,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQuantity,
      updateItemNote,
      clearBucket,
      isInBucket,
      getItemQuantity,
    }),
    [
      items,
      isDrawerOpen,
      totalStyles,
      totalUnits,
      hydrated,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQuantity,
      updateItemNote,
      clearBucket,
      isInBucket,
      getItemQuantity,
    ]
  );

  return (
    <BucketContext.Provider value={value}>{children}</BucketContext.Provider>
  );
}

export function useBucket(): BucketContextValue {
  const ctx = useContext(BucketContext);
  if (!ctx) {
    throw new Error("useBucket must be used inside BucketProvider");
  }
  return ctx;
}
