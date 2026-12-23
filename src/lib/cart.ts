"use client";

import { useMemo, useSyncExternalStore } from "react";

export type CartItem = { id: string; quantity: number };
const storageKey = "morrow-cart";
const changeEvent = "morrow-cart-changed";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(changeEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(changeEvent, callback);
  };
}

function readSnapshot() {
  return window.localStorage.getItem(storageKey) ?? "[]";
}

function parseCart(snapshot: string): CartItem[] {
  try {
    const value: unknown = JSON.parse(snapshot);
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is CartItem =>
      typeof item?.id === "string" && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99
    );
  } catch {
    return [];
  }
}

export function useCart() {
  const snapshot = useSyncExternalStore(subscribe, readSnapshot, () => "[]");
  return useMemo(() => parseCart(snapshot), [snapshot]);
}

export function setCartQuantity(id: string, quantity: number) {
  const items = parseCart(readSnapshot()).filter((item) => item.id !== id);
  if (quantity > 0) items.push({ id, quantity: Math.min(99, Math.floor(quantity)) });
  window.localStorage.setItem(storageKey, JSON.stringify(items));
  window.dispatchEvent(new Event(changeEvent));
}

export function addCartItem(id: string) {
  const current = parseCart(readSnapshot()).find((item) => item.id === id);
  setCartQuantity(id, (current?.quantity ?? 0) + 1);
}

export function clearCart() {
  window.localStorage.removeItem(storageKey);
  window.dispatchEvent(new Event(changeEvent));
}
