"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { Product } from "@/types/catalog";

const STORAGE_KEY = "truly-m-bucket-v2";
const LEGACY_STORAGE_KEY = "truly-m-bucket-v1";
const EMPTY_ITEMS: Product[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined = undefined;
let cachedSnapshot: Product[] = EMPTY_ITEMS;

function isValidProduct(candidate: unknown): candidate is Product {
  return (
    Boolean(candidate) &&
    typeof candidate === "object" &&
    typeof (candidate as Product).id === "string" &&
    typeof (candidate as Product).title === "string" &&
    typeof (candidate as Product).image === "string" &&
    typeof (candidate as Product).categorySlug === "string"
  );
}

function sanitizeItems(parsed: unknown): Product[] {
  if (!Array.isArray(parsed)) return EMPTY_ITEMS;
  const seen = new Set<string>();
  const result: Product[] = [];

  for (const entry of parsed) {
    const product = isValidProduct(entry)
      ? entry
      : entry &&
          typeof entry === "object" &&
          isValidProduct((entry as { product?: unknown }).product)
        ? (entry as { product: Product }).product
        : null;

    if (product && !seen.has(product.id)) {
      seen.add(product.id);
      result.push(product);
    }
  }

  return result;
}

function getBucketSnapshot(): Product[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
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

function getServerSnapshot(): Product[] {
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
    if (event.key === STORAGE_KEY || event.key === LEGACY_STORAGE_KEY) {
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

function updateStoredBucket(updater: (prev: Product[]) => Product[]): void {
  const prev = getBucketSnapshot();
  const next = updater(prev);
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    cachedRaw = raw;
    cachedSnapshot = next;
  } catch {
    cachedSnapshot = next;
  }
  listeners.forEach((listener) => listener());
}

const emptySubscribe = () => () => {};

interface BucketContextValue {
  items: Product[];
  isDrawerOpen: boolean;
  totalCount: number;
  hydrated: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  clearBucket: () => void;
  isInBucket: (productId: string) => boolean;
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

  // Strictly enforce at most 1 piece per unique model ID
  const addItem = useCallback((product: Product) => {
    updateStoredBucket((prev) => {
      if (prev.some((entry) => entry.id === product.id)) {
        return prev;
      }
      return [...prev, product];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    updateStoredBucket((prev) =>
      prev.filter((entry) => entry.id !== productId)
    );
  }, []);

  const clearBucket = useCallback(() => {
    updateStoredBucket(() => EMPTY_ITEMS);
  }, []);

  const isInBucket = useCallback(
    (productId: string) => items.some((entry) => entry.id === productId),
    [items]
  );

  const totalCount = items.length;

  const value = useMemo<BucketContextValue>(
    () => ({
      items,
      isDrawerOpen,
      totalCount,
      hydrated,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      clearBucket,
      isInBucket,
    }),
    [
      items,
      isDrawerOpen,
      totalCount,
      hydrated,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      clearBucket,
      isInBucket,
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
