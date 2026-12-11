"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import type { Product } from "@/lib/catalog";
import { getEffectivePrice } from "@/lib/store";

export type ThemeMode = "day" | "night";

export interface CartItem {
  key: string;
  productId: number;
  name: string;
  brand: string;
  sku: string;
  image: string;
  unitPrice: number;
  originalPrice: number;
  quantity: number;
  maxStock: number;
  selectedOption: string | null;
}

interface StoreContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  kitDiscount: number;
  clubPointsEarned: number;
  wishlistIds: number[];
  cartOpen: boolean;
  checkoutOpen: boolean;
  quickViewProduct: Product | null;
  advisorOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setAdvisorOpen: (open: boolean) => void;
  addToCart: (product: Product, selectedOption?: string | null, openDrawer?: boolean) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
}

const THEME_KEY = "eruulmend-theme";
const CART_KEY = "eruulmend-cart";
const WISH_KEY = "eruulmend-wishlist";

const StoreContext = createContext<StoreContextValue | null>(null);

function resolveInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "day";
  const saved = window.localStorage.getItem(THEME_KEY);
  if (saved === "day" || saved === "night") return saved;
  const hour = new Date().getHours();
  return hour >= 6 && hour < 19 ? "day" : "night";
}

function toCartItem(product: Product, selectedOption: string | null): CartItem {
  const optionVal =
    selectedOption ??
    (product.options[0]?.values[0]
      ? `${product.options[0].title}: ${product.options[0].values[0]}`
      : null);
  return {
    key: `${product.id}::${optionVal ?? "default"}`,
    productId: product.id,
    name: product.name,
    brand: product.brand,
    sku: product.sku,
    image: product.images[0],
    unitPrice: getEffectivePrice(product.price, product.salePrice),
    originalPrice: product.price,
    quantity: 1,
    maxStock: product.hasInventory ? Math.max(1, product.stock) : 99,
    selectedOption: optionVal,
  };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("day");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [advisorOpen, setAdvisorOpen] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const resolved = resolveInitialTheme();
      setTheme(resolved);
      document.documentElement.dataset.theme = resolved;
      try {
        const sc = window.localStorage.getItem(CART_KEY);
        if (sc) {
          const parsed = JSON.parse(sc);
          if (Array.isArray(parsed)) setCart(parsed);
        }
        const sw = window.localStorage.getItem(WISH_KEY);
        if (sw) {
          const parsed = JSON.parse(sw);
          if (Array.isArray(parsed)) setWishlistIds(parsed);
        }
      } catch {
        // ignore
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "day" ? "night" : "day";
      document.documentElement.dataset.theme = next;
      window.localStorage.setItem(THEME_KEY, next);
      return next;
    });
  }, []);

  const persistCart = useCallback((next: CartItem[]) => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const addToCart = useCallback(
    (product: Product, selectedOption: string | null = null, openDrawer = true) => {
      if (!product.inStock) return;
      const incoming = toCartItem(product, selectedOption);
      setCart((prev) => {
        const exists = prev.find((i) => i.key === incoming.key);
        const next = exists
          ? prev.map((i) =>
              i.key === incoming.key
                ? { ...i, quantity: Math.min(i.quantity + 1, i.maxStock) }
                : i,
            )
          : [...prev, incoming];
        persistCart(next);
        return next;
      });
      if (openDrawer) setCartOpen(true);
    },
    [persistCart],
  );

  const updateQuantity = useCallback(
    (key: string, delta: number) => {
      setCart((prev) => {
        const next = prev
          .map((item) => {
            if (item.key !== key) return item;
            const qty = Math.min(item.maxStock, item.quantity + delta);
            return qty > 0 ? { ...item, quantity: qty } : null;
          })
          .filter((i): i is CartItem => i !== null);
        persistCart(next);
        return next;
      });
    },
    [persistCart],
  );

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => {
        const next = prev.filter((item) => item.key !== key);
        persistCart(next);
        return next;
      });
    },
    [persistCart],
  );

  const clearCart = useCallback(() => {
    setCart([]);
    persistCart([]);
  }, [persistCart]);

  const toggleWishlist = useCallback((productId: number) => {
    setWishlistIds((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      try {
        window.localStorage.setItem(WISH_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const isWishlisted = useCallback(
    (productId: number) => wishlistIds.includes(productId),
    [wishlistIds],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart],
  );

  const kitDiscount = useMemo(() => {
    if (cartCount >= 3) return Math.round(cartSubtotal * 0.12);
    if (cartCount === 2) return Math.round(cartSubtotal * 0.08);
    return 0;
  }, [cartCount, cartSubtotal]);

  const clubPointsEarned = useMemo(
    () => Math.round(Math.max(0, cartSubtotal - kitDiscount) * 0.05),
    [cartSubtotal, kitDiscount],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      theme,
      toggleTheme,
      cart,
      cartCount,
      cartSubtotal,
      kitDiscount,
      clubPointsEarned,
      wishlistIds,
      cartOpen,
      checkoutOpen,
      quickViewProduct,
      advisorOpen,
      setCartOpen,
      setCheckoutOpen,
      setQuickViewProduct,
      setAdvisorOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
    }),
    [
      theme,
      toggleTheme,
      cart,
      cartCount,
      cartSubtotal,
      kitDiscount,
      clubPointsEarned,
      wishlistIds,
      cartOpen,
      checkoutOpen,
      quickViewProduct,
      advisorOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
    ],
  );

  return (
    <MotionConfig reducedMotion="user">
      <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
    </MotionConfig>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
