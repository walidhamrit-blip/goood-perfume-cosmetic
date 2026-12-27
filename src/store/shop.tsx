import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { dictionaries, type Dict, type Lang } from "@/lib/i18n";
import { productById } from "@/data/catalog";

export type Theme = "light" | "dark";
export type CartLine = { id: string; qty: number; shade?: number };
export type ToastMessage = { id: number; text: string };

const FREE_SHIPPING_FROM = 120;
const SHIPPING_FLAT = 9;

const lineKey = (l: { id: string; shade?: number }) => `${l.id}::${l.shade ?? ""}`;

type ShopValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  dir: "ltr" | "rtl";
  d: Dict;
  theme: Theme;
  toggleTheme: () => void;
  cart: CartLine[];
  addToCart: (id: string, shade?: number, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  freeFrom: number;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  quickView: { id: string; shade?: number } | null;
  openQuick: (id: string, shade?: number) => void;
  closeQuick: () => void;
  wishlist: string[];
  toggleWish: (id: string) => boolean;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  articleOpen: string | null;
  openArticle: (id: string) => void;
  closeArticle: () => void;
  cinema: boolean;
  setCinema: (v: boolean) => void;
  toast: ToastMessage | null;
  notify: (text: string) => void;
  lineKey: typeof lineKey;
};

const ShopContext = createContext<ShopValue | null>(null);

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — ignore */
  }
}

const STORAGE = {
  theme: "elara:theme",
  lang: "elara:lang",
  cart: "elara:cart",
  wish: "elara:wishlist",
};

export function ShopProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = read<string>(STORAGE.lang, "fr");
    return stored === "en" || stored === "ar" || stored === "fr" ? stored : "fr";
  });
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = read<string>(STORAGE.theme, "light");
    return stored === "dark" ? "dark" : "light";
  });
  const [cart, setCart] = useState<CartLine[]>(() => {
    const stored = read<CartLine[]>(STORAGE.cart, []);
    if (!Array.isArray(stored)) return [];
    return stored.filter((l) => l && typeof l.id === "string" && productById(l.id) && l.qty > 0);
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const stored = read<string[]>(STORAGE.wish, []);
    return Array.isArray(stored) ? stored.filter((id) => productById(id)) : [];
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<{ id: string; shade?: number } | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [articleOpen, setArticleOpen] = useState<string | null>(null);
  const [cinema, setCinema] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimer = useRef<number | null>(null);
  const toastId = useRef(0);

  const d = dictionaries[lang];
  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";

  /* ---- Side effects: html attributes + persistence ---- */
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.lang = lang;
    root.dir = dir;
    write(STORAGE.lang, lang);
  }, [lang, dir, theme]);

  useEffect(() => {
    write(STORAGE.theme, theme);
  }, [theme]);

  useEffect(() => {
    write(STORAGE.cart, cart);
  }, [cart]);

  useEffect(() => {
    write(STORAGE.wish, wishlist);
  }, [wishlist]);

  /* ---- Toasts ---- */
  const notify = useCallback((text: string) => {
    toastId.current += 1;
    setToast({ id: toastId.current, text });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3000);
  }, []);

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    },
    [],
  );

  /* ---- Cart ---- */
  const addToCart = useCallback((id: string, shade?: number, qty = 1) => {
    setCart((prev) => {
      const key = lineKey({ id, shade });
      const existing = prev.find((l) => lineKey(l) === key);
      if (existing) {
        return prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(l.qty + qty, 9) } : l));
      }
      return [...prev, { id, shade, qty }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((l) => lineKey(l) !== key)
        : prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(qty, 9) } : l)),
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setCart((prev) => prev.filter((l) => lineKey(l) !== key));
  }, []);

  const { count, subtotal } = useMemo(() => {
    let c = 0;
    let s = 0;
    for (const l of cart) {
      const p = productById(l.id);
      if (!p) continue;
      c += l.qty;
      s += p.price * l.qty;
    }
    return { count: c, subtotal: s };
  }, [cart]);

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FLAT;
  const total = subtotal + shipping;

  /* ---- Quick view / wishlist / overlays ---- */
  const openQuick = useCallback((id: string, shade?: number) => setQuickView({ id, shade }), []);
  const closeQuick = useCallback(() => setQuickView(null), []);

  const toggleWish = useCallback((id: string) => {
    let added = false;
    setWishlist((prev) => {
      if (prev.includes(id)) {
        added = false;
        return prev.filter((x) => x !== id);
      }
      added = true;
      return [...prev, id];
    });
    return added;
  }, []);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  const openArticle = useCallback((id: string) => setArticleOpen(id), []);
  const closeArticle = useCallback(() => setArticleOpen(null), []);

  const anyOverlayOpen = cartOpen || !!quickView || searchOpen || menuOpen || !!articleOpen;
  useEffect(() => {
    document.body.style.overflow = anyOverlayOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [anyOverlayOpen]);

  const value = useMemo<ShopValue>(
    () => ({
      lang,
      setLang,
      dir,
      d,
      theme,
      toggleTheme,
      cart,
      addToCart,
      setQty,
      removeLine,
      count,
      subtotal,
      shipping,
      total,
      freeFrom: FREE_SHIPPING_FROM,
      cartOpen,
      setCartOpen,
      quickView,
      openQuick,
      closeQuick,
      wishlist,
      toggleWish,
      searchOpen,
      setSearchOpen,
      menuOpen,
      setMenuOpen,
      articleOpen,
      openArticle,
      closeArticle,
      cinema,
      setCinema,
      toast,
      notify,
      lineKey,
    }),
    [
      lang,
      setLang,
      dir,
      d,
      theme,
      toggleTheme,
      cart,
      addToCart,
      setQty,
      removeLine,
      count,
      subtotal,
      shipping,
      total,
      cartOpen,
      quickView,
      openQuick,
      closeQuick,
      wishlist,
      toggleWish,
      searchOpen,
      menuOpen,
      articleOpen,
      openArticle,
      closeArticle,
      cinema,
      toast,
      notify,
    ],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
}
