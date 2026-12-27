import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Heart,
  Info,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { useShop } from "@/store/shop";
import { fmt, formatPrice } from "@/lib/i18n";
import { posts, productById, products } from "@/data/catalog";
import { Badge, Button, EASE_LUX, Price, Stars, useMediaQuery } from "@/components/ui";
import { LogoMark } from "@/components/Header";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/*  Escape helper                                                      */
/* ------------------------------------------------------------------ */
function useEscape(active: boolean, onEscape: () => void) {
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onEscape();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, onEscape]);
}

/* ------------------------------------------------------------------ */
/*  Scroll progress bar                                                */
/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 32, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[66] h-[2px] origin-left bg-gradient-to-r from-[#9c7a4c] via-[#e6cda3] to-[#9c7a4c] rtl:origin-right"
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Cursor ring (desktop, fine pointer)                                */
/* ------------------------------------------------------------------ */
export function CursorRing() {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 380, damping: 34, mass: 0.32 });
  const sy = useSpring(y, { stiffness: 380, damping: 34, mass: 0.32 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!fine) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const target = e.target as Element | null;
      setActive(
        !!target?.closest?.("a, button, [data-cursor], input, textarea, select, label"),
      );
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[130] hidden lg:block"
      style={{ x: sx, y: sy }}
    >
      <motion.span
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c9a46b]"
        animate={{
          width: active ? 56 : 30,
          height: active ? 56 : 30,
          opacity: active ? 0.95 : 0.5,
          backgroundColor: active ? "rgba(201,164,107,0.14)" : "rgba(201,164,107,0)",
        }}
        transition={{ duration: 0.4, ease: EASE_LUX }}
      />
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Preloader                                                          */
/* ------------------------------------------------------------------ */
const SEEN_KEY = "elara:seen";

export function Preloader() {
  const { d } = useShop();
  const [done, setDone] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  const finish = useCallback(() => {
    setDone(true);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    if (done) return;
    document.body.style.overflow = "hidden";
    const DURATION = 1850;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);
    // Re-assert the lock after the shop provider's overlay effect has run.
    const lock = window.setTimeout(() => {
      document.body.style.overflow = "hidden";
    }, 0);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(lock);
      document.body.style.overflow = "";
    };
  }, [done, finish]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0a0807] text-[#f4eee5]"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1.05, ease: EASE_LUX }}
          role="status"
          aria-live="polite"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE_LUX }}
            className="flex flex-col items-center px-6"
          >
            <LogoMark className="h-12 w-12 text-[#e6cda3]" />
            <p className="u-title logo-word mt-6 text-[2.4rem] md:text-[3rem]">
              {d.preloader.hello}
            </p>
            <p className="u-eyebrow mt-3 text-center text-[0.5rem] text-[#e8dfd1]/55">
              {d.preloader.sub}
            </p>
            <div className="relative mt-9 h-px w-48 overflow-hidden bg-white/15">
              <span
                className="absolute inset-y-0 start-0 block bg-[#e6cda3]"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
            <p className="u-eyebrow num-latn mt-4 text-[0.5rem] text-[#e8dfd1]/45">
              {String(Math.round(progress * 100)).padStart(2, "0")} %
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Cinema mode — letterbox + vignette + extra grain                   */
/* ------------------------------------------------------------------ */
export function CinemaOverlay() {
  const { cinema, setCinema, d } = useShop();
  useEscape(cinema, () => setCinema(false));

  return (
    <AnimatePresence>
      {cinema && (
        <motion.div
          key="cinema"
          className="pointer-events-none fixed inset-0 z-[76]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE_LUX }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(112%_86%_at_50%_45%,transparent_48%,rgba(4,3,2,.74)_100%)]"
          />
          <div className="film-grain" style={{ zIndex: 77, opacity: 0.11 }} aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 bg-black"
            initial={{ height: 0 }}
            animate={{ height: "5.4vh" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.75, ease: EASE_LUX }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 bg-black"
            initial={{ height: 0 }}
            animate={{ height: "5.4vh" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.75, ease: EASE_LUX }}
          />
          <div className="pointer-events-auto absolute inset-x-0 bottom-[5.4vh] flex justify-center">
            <motion.button
              type="button"
              onClick={() => setCinema(false)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_LUX }}
              className="u-eyebrow flex items-center gap-2.5 border border-white/20 bg-black/65 px-4 py-2.5 text-[0.5rem] text-[#f4eee5] backdrop-blur-md transition-colors duration-500 hover:border-[#e6cda3] hover:text-[#e6cda3]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              {d.header.cinemaOn}
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Toast                                                              */
/* ------------------------------------------------------------------ */
export function Toast() {
  const { toast } = useShop();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[120] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.5, ease: EASE_LUX }}
            className="pointer-events-auto flex max-w-md items-center gap-3 border border-[#e6cda3]/30 bg-[#0b0908]/95 px-5 py-3.5 text-[#f4eee5] shadow-[0_28px_70px_-24px_rgba(0,0,0,.7)] backdrop-blur-md"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#e6cda3]" strokeWidth={1.5} />
            <p className="text-[0.85rem] leading-snug text-[#f3ead9]">{toast.text}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Cart drawer                                                        */
/* ------------------------------------------------------------------ */
export function CartDrawer() {
  const {
    d,
    lang,
    dir,
    cart,
    cartOpen,
    setCartOpen,
    setQty,
    removeLine,
    subtotal,
    shipping,
    total,
    freeFrom,
    count,
    notify,
    lineKey,
    openQuick,
  } = useShop();

  useEscape(cartOpen, useCallback(() => setCartOpen(false), [setCartOpen]));

  const sign = dir === "rtl" ? -1 : 1;
  const progress = Math.min(1, subtotal / freeFrom);
  const remaining = Math.max(0, freeFrom - subtotal);

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.button
          key="cart-backdrop"
          type="button"
          aria-label={d.aria.close}
          onClick={() => setCartOpen(false)}
          className="fixed inset-0 z-[96] cursor-default bg-black/60 backdrop-blur-[3px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        />
      )}
      {cartOpen && (
        <motion.aside
          key="cart-panel"
          role="dialog"
          aria-modal="true"
          aria-label={d.cart.title}
          className="fixed inset-y-0 end-0 z-[97] flex w-full max-w-[27rem] flex-col bg-paper text-ink shadow-[-34px_0_90px_-34px_rgba(0,0,0,.6)] transition-colors duration-700 rtl:shadow-[34px_0_90px_-34px_rgba(0,0,0,.6)]"
          initial={{ x: `${sign * 100}%` }}
          animate={{ x: 0 }}
          exit={{ x: `${sign * 100}%` }}
          transition={{ duration: 0.72, ease: EASE_LUX }}
        >
          {/* header */}
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-6 py-5">
            <div>
              <p className="u-eyebrow text-gold">{d.meta.brand}</p>
              <h2 className="u-title mt-1.5 flex items-baseline gap-2 text-[1.8rem] leading-none text-ink">
                {d.cart.title}
                <span className="u-eyebrow num-latn text-[0.55rem] text-muted">
                  {count} {count === 1 ? d.cart.piece : d.cart.pieces}
                </span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              aria-label={d.aria.close}
              className="icon-btn -me-2 -mt-1 border border-line text-ink"
            >
              <X className="h-[18px] w-[18px]" strokeWidth={1.4} />
            </button>
          </div>

          {/* gift meter */}
          <div className="shrink-0 border-b border-line px-6 py-4">
            <p className="u-eyebrow flex items-center gap-2 text-[0.5rem] text-muted">
              {remaining <= 0 ? (
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.4} />
              ) : (
                <Truck className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.4} />
              )}
              {remaining <= 0
                ? d.cart.giftOk
                : fmt(d.cart.gift, { amount: formatPrice(remaining, lang) })}
            </p>
            <div className="mt-3 h-[2px] w-full overflow-hidden bg-line">
              <motion.span
                className="block h-full bg-gradient-to-r from-[#b08a55] to-[#e6cda3]"
                style={{ transformOrigin: sign === 1 ? "left" : "right" }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress }}
                transition={{ duration: 0.8, ease: EASE_LUX }}
              />
            </div>
          </div>

          {/* lines */}
          <div className="no-scrollbar flex-1 overflow-y-auto px-6 py-5">
            {cart.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-5 py-14 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-gold">
                  <ShoppingBag className="h-6 w-6" strokeWidth={1.2} />
                </span>
                <div>
                  <p className="u-title text-[1.55rem] leading-tight text-ink">{d.cart.empty}</p>
                  <p className="mt-2 text-[0.88rem] text-muted">{d.cart.emptySub}</p>
                </div>
                <Button variant="outline-ink" onClick={() => setCartOpen(false)}>
                  {d.cart.continue}
                </Button>
              </div>
            ) : (
              <ul className="space-y-6">
                <AnimatePresence initial={false}>
                  {cart.map((line) => {
                    const product = productById(line.id);
                    if (!product) return null;
                    const key = lineKey(line);
                    const shade = product.shades?.[line.shade ?? 0];
                    return (
                      <motion.li
                        key={key}
                        layout
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        transition={{ duration: 0.45, ease: EASE_LUX }}
                        className="flex gap-4"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setCartOpen(false);
                            openQuick(product.id, line.shade);
                          }}
                          aria-label={`${d.card.quick} — ${product.name[lang]}`}
                          className="relative h-28 w-24 shrink-0 overflow-hidden bg-elev"
                        >
                          <img
                            src={product.img}
                            alt={product.name[lang]}
                            loading="lazy"
                            decoding="async"
                            style={{ objectPosition: product.position ?? "50% 50%" }}
                            className="h-full w-full object-cover"
                          />
                        </button>

                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="u-eyebrow text-[0.48rem] text-gold">
                                {d.products.filters[product.cat]}
                              </p>
                              <p className="u-title mt-1 text-[1.15rem] leading-tight text-ink">
                                {product.name[lang]}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                removeLine(key);
                                notify(fmt(d.toast.removed, { name: product.name[lang] }));
                              }}
                              aria-label={d.cart.remove}
                              className="-me-1 -mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors duration-500 hover:bg-elev hover:text-gold"
                            >
                              <X className="h-4 w-4" strokeWidth={1.4} />
                            </button>
                          </div>

                          {shade && (
                            <p className="u-eyebrow mt-2 flex items-center gap-2 text-[0.48rem] text-muted">
                              <span
                                className="inline-block h-2.5 w-2.5 rounded-full ring-1 ring-line"
                                style={{ background: shade.hex }}
                              />
                              {shade.name[lang]}
                            </p>
                          )}

                          <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                            <div className="inline-flex items-center border border-line">
                              <button
                                type="button"
                                onClick={() => setQty(key, line.qty - 1)}
                                aria-label={`${d.cart.quantity} −`}
                                className="flex h-8 w-8 items-center justify-center text-muted transition-colors duration-500 hover:text-gold"
                              >
                                <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                              </button>
                              <span className="num-latn w-7 text-center text-[0.8rem] text-ink">
                                {line.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQty(key, line.qty + 1)}
                                aria-label={`${d.cart.quantity} +`}
                                className="flex h-8 w-8 items-center justify-center text-muted transition-colors duration-500 hover:text-gold"
                              >
                                <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                              </button>
                            </div>
                            <Price
                              price={product.price * line.qty}
                              old={product.old ? product.old * line.qty : undefined}
                            />
                          </div>
                        </div>
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
            )}
          </div>

          {/* totals */}
          {cart.length > 0 && (
            <div className="shrink-0 border-t border-line bg-surface px-6 py-5 transition-colors duration-700">
              <dl className="space-y-2.5 text-[0.88rem]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">{d.cart.subtotal}</dt>
                  <dd className="num-latn text-ink">{formatPrice(subtotal, lang)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">{d.cart.shipping}</dt>
                  <dd className={cn("num-latn", shipping === 0 ? "text-gold" : "text-ink")}>
                    {shipping === 0 ? d.cart.free : formatPrice(shipping, lang)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-line pt-3">
                  <dt className="u-title text-[1.2rem] text-ink">{d.cart.title}</dt>
                  <dd className="u-title num-latn text-[1.6rem] text-ink">
                    {formatPrice(total, lang)}
                  </dd>
                </div>
              </dl>

              <Button
                variant="gold"
                arrow
                className="mt-5 w-full"
                onClick={() => notify(d.toast.checkout)}
              >
                {d.cart.checkout}
              </Button>

              <p className="mt-3 flex items-center justify-center gap-2 text-center text-[0.72rem] text-muted">
                <Check className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.5} />
                {d.cart.secure}
              </p>
              <p className="mt-2 text-center text-[0.7rem] text-muted/80">{d.cart.demo}</p>
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Quick view                                                         */
/* ------------------------------------------------------------------ */
export function QuickView() {
  const {
    quickView,
    closeQuick,
    d,
    lang,
    addToCart,
    notify,
    wishlist,
    toggleWish,
    setCartOpen,
  } = useShop();
  const product = quickView ? productById(quickView.id) : undefined;
  const [shade, setShade] = useState(0);
  const [qty, setQty] = useState(1);

  useEscape(!!product, closeQuick);

  useEffect(() => {
    setShade(quickView?.shade ?? 0);
    setQty(1);
  }, [quickView?.id, quickView?.shade]);

  const wished = product ? wishlist.includes(product.id) : false;

  const handleAdd = () => {
    if (!product) return;
    addToCart(product.id, product.shades ? shade : undefined, qty);
    notify(fmt(d.toast.added, { name: product.name[lang] }));
    closeQuick();
    setCartOpen(true);
  };

  const handleWish = () => {
    if (!product) return;
    const added = toggleWish(product.id);
    notify(fmt(added ? d.toast.wish : d.toast.wishOff, { name: product.name[lang] }));
  };

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.button
            key="qv-backdrop"
            type="button"
            aria-label={d.quick.close}
            onClick={closeQuick}
            className="fixed inset-0 z-[98] cursor-default bg-black/65 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          />
          <div
            key="qv-wrap"
            className="pointer-events-none fixed inset-0 z-[99] flex items-end justify-center sm:items-center sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={product.name[lang]}
              className="pointer-events-auto grid max-h-[92svh] w-full max-w-5xl overflow-y-auto bg-paper text-ink shadow-[0_50px_140px_-40px_rgba(0,0,0,.7)] transition-colors duration-700 md:grid-cols-2"
              initial={{ opacity: 0, y: 46, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 26, scale: 0.985 }}
              transition={{ duration: 0.65, ease: EASE_LUX }}
            >
              {/* image */}
              <div className="relative min-h-[290px] overflow-hidden bg-elev sm:min-h-[380px] md:min-h-[620px]">
                <img
                  src={product.img}
                  alt={product.name[lang]}
                  style={{ objectPosition: product.position ?? "50% 50%" }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {product.badge && (
                  <Badge badge={product.badge} className="absolute start-5 top-5 z-10" />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              </div>

              {/* details */}
              <div className="relative flex flex-col p-7 md:p-10">
                <button
                  type="button"
                  onClick={closeQuick}
                  aria-label={d.quick.close}
                  className="absolute end-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper/85 text-ink backdrop-blur-md transition-colors duration-500 hover:border-gold hover:text-gold"
                >
                  <X className="h-[18px] w-[18px]" strokeWidth={1.4} />
                </button>

                <p className="u-eyebrow mt-12 text-gold sm:mt-10 md:mt-0">
                  {d.quick.eyebrow} — {d.products.filters[product.cat]}
                </p>
                <h2 className="u-title mt-3 pe-10 text-[clamp(1.9rem,3.4vw,2.7rem)] leading-[1.05] text-ink">
                  {product.name[lang]}
                </h2>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <Stars rating={product.rating} reviews={product.reviews} />
                  <Price
                    price={product.price}
                    old={product.old}
                    className="text-[1.05rem]"
                  />
                </div>

                <p className="mt-5 text-[0.92rem] leading-relaxed text-muted">{product.desc[lang]}</p>

                {product.shades && (
                  <div className="mt-7">
                    <p className="u-label text-muted">
                      {d.quick.shade} —{" "}
                      <span className="text-ink">{product.shades[shade]?.name[lang]}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      {product.shades.map((s, i) => (
                        <button
                          key={s.hex}
                          type="button"
                          onClick={() => setShade(i)}
                          aria-label={s.name[lang]}
                          aria-pressed={i === shade}
                          className={cn(
                            "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500",
                            i === shade
                              ? "scale-105 border-gold"
                              : "border-line hover:border-goldsoft",
                          )}
                        >
                          <span
                            className="h-6 w-6 rounded-full"
                            style={{ background: s.hex }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <ul className="mt-7 space-y-2.5 border-t border-line pt-6">
                  {product.details.map((detail) => (
                    <li
                      key={detail.fr}
                      className="flex items-start gap-3 text-[0.86rem] leading-relaxed text-muted"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} />
                      {detail[lang]}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-center gap-3">
                  <div className="inline-flex h-[52px] shrink-0 items-center border border-line">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label={`${d.cart.quantity} −`}
                      className="flex h-full w-10 items-center justify-center text-muted transition-colors duration-500 hover:text-gold"
                    >
                      <Minus className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <span className="num-latn w-8 text-center text-[0.9rem] text-ink">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(9, q + 1))}
                      aria-label={`${d.cart.quantity} +`}
                      className="flex h-full w-10 items-center justify-center text-muted transition-colors duration-500 hover:text-gold"
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>

                  <Button variant="gold" onClick={handleAdd} arrow className="min-w-0 flex-1">
                    {d.quick.add}
                  </Button>

                  <button
                    type="button"
                    onClick={handleWish}
                    aria-label={wished ? d.card.wishRemove : d.card.wish}
                    aria-pressed={wished}
                    className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center border border-line text-ink transition-colors duration-500 hover:border-gold hover:text-gold"
                  >
                    <Heart
                      className={cn("h-5 w-5", wished && "fill-current text-gold")}
                      strokeWidth={1.3}
                    />
                  </button>
                </div>

                <p className="u-eyebrow mt-5 text-[0.46rem] text-muted">
                  {d.quick.ref} — ELR-{product.id.slice(0, 6).toUpperCase()}
                </p>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Search overlay                                                     */
/* ------------------------------------------------------------------ */
export function SearchOverlay() {
  const { searchOpen, setSearchOpen, openQuick, d, lang } = useShop();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEscape(searchOpen, useCallback(() => setSearchOpen(false), [setSearchOpen]));

  useEffect(() => {
    if (!searchOpen) {
      setQuery("");
      return;
    }
    const focus = window.setTimeout(() => inputRef.current?.focus(), 380);
    return () => window.clearTimeout(focus);
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) =>
      [p.name.fr, p.name.en, p.name.ar, p.cat, d.products.filters[p.cat]]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query, d]);

  const popular = products.slice(0, 4);
  const showResults = query.trim().length > 0;

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          key="search"
          className="fixed inset-0 z-[94] overflow-y-auto bg-paper/97 text-ink backdrop-blur-xl"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.75, ease: EASE_LUX }}
          role="dialog"
          aria-modal="true"
          aria-label={d.aria.search}
        >
          <div className="shell mx-auto w-full max-w-3xl pb-24 pt-28 md:pt-36">
            <div className="flex items-start justify-between gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: EASE_LUX }}
              >
                <p className="u-eyebrow text-gold">{d.aria.search}</p>
                <h2 className="u-title mt-2 text-[clamp(2rem,5vw,3.2rem)] leading-tight text-ink">
                  {d.search.title}
                </h2>
              </motion.div>
              <motion.button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label={d.aria.close}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="icon-btn mt-1 shrink-0 border border-line text-ink"
              >
                <X className="h-[18px] w-[18px]" strokeWidth={1.4} />
              </motion.button>
            </div>

            <motion.form
              onSubmit={(e) => e.preventDefault()}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: EASE_LUX }}
              className="mt-9 flex items-center gap-4 border-b border-line pb-4 focus-within:border-gold"
            >
              <Search className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.3} />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={d.search.placeholder}
                aria-label={d.aria.search}
                className="u-title w-full bg-transparent text-[clamp(1.4rem,3.4vw,2.3rem)] text-ink placeholder:text-muted/45 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={d.common.close}
                  className="icon-btn shrink-0 text-muted hover:text-ink"
                >
                  <X className="h-4 w-4" strokeWidth={1.4} />
                </button>
              )}
            </motion.form>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-4 flex items-center gap-2 text-[0.82rem] text-muted"
            >
              <Info className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.5} />
              {d.search.hint}
            </motion.p>

            {/* results */}
            {showResults ? (
              <div className="mt-10">
                {results.length === 0 ? (
                  <p className="u-title py-8 text-[1.4rem] text-muted">{d.search.empty}</p>
                ) : (
                  <ul className="divide-y divide-line border-y border-line">
                    <AnimatePresence initial={false}>
                      {results.map((p, i) => (
                        <motion.li
                          key={p.id}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5, delay: i * 0.04, ease: EASE_LUX }}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              openQuick(p.id);
                            }}
                            className="group flex w-full items-center gap-5 py-4 text-start"
                          >
                            <span className="block h-20 w-16 shrink-0 overflow-hidden bg-elev">
                              <img
                                src={p.img}
                                alt=""
                                style={{ objectPosition: p.position ?? "50% 50%" }}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                loading="lazy"
                              />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="u-eyebrow block text-[0.48rem] text-gold">
                                {d.products.filters[p.cat]}
                              </span>
                              <span className="u-title mt-1 block text-[1.25rem] leading-tight text-ink">
                                {p.name[lang]}
                              </span>
                            </span>
                            <Price price={p.price} old={p.old} className="shrink-0" />
                            <ArrowUpRight
                              className="hidden h-4 w-4 shrink-0 text-muted transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold sm:block rtl:-scale-x-100"
                              strokeWidth={1.5}
                            />
                          </button>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                )}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: EASE_LUX }}
                className="mt-10"
              >
                <p className="u-eyebrow text-[0.52rem] text-muted">{d.search.popular}</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {popular.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setQuery(p.name[lang])}
                      className="u-label border border-line px-4 py-2.5 text-[0.6rem] text-ink/80 transition-all duration-500 hover:border-gold hover:text-gold"
                    >
                      {p.name[lang]}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Journal article modal                                              */
/* ------------------------------------------------------------------ */
export function ArticleModal() {
  const { articleOpen, closeArticle, d, lang } = useShop();
  const post = posts.find((p) => p.id === articleOpen);

  useEscape(!!post, closeArticle);

  return (
    <AnimatePresence>
      {post && (
        <>
          <motion.button
            key="article-backdrop"
            type="button"
            aria-label={d.journal.close}
            onClick={closeArticle}
            className="fixed inset-0 z-[98] cursor-default bg-black/65 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          />
          <div
            key="article-wrap"
            className="pointer-events-none fixed inset-0 z-[99] flex items-end justify-center sm:items-center sm:p-6"
          >
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-label={post.title[lang]}
              className="pointer-events-auto max-h-[92svh] w-full max-w-3xl overflow-y-auto bg-paper text-ink shadow-[0_50px_140px_-40px_rgba(0,0,0,.7)]"
              initial={{ opacity: 0, y: 46, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 26, scale: 0.985 }}
              transition={{ duration: 0.65, ease: EASE_LUX }}
            >
              <div className="relative h-56 overflow-hidden sm:h-72">
                <img
                  src={post.img}
                  alt={post.title[lang]}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0807]/70 via-transparent to-transparent" />
                <button
                  type="button"
                  onClick={closeArticle}
                  aria-label={d.journal.close}
                  className="absolute end-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35 text-[#f6f0e6] backdrop-blur-md transition-colors duration-500 hover:bg-[#e6cda3] hover:text-[#17120e]"
                >
                  <X className="h-[18px] w-[18px]" strokeWidth={1.4} />
                </button>
                <span className="u-label absolute bottom-5 start-5 bg-[#f4eee5]/95 px-3 py-1.5 text-[0.55rem] text-[#17120e]">
                  {post.cat[lang]}
                </span>
              </div>

              <div className="p-7 md:p-12">
                <div className="u-eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.52rem] text-muted">
                  <span>{post.date[lang]}</span>
                  <span className="inline-block h-px w-5 bg-line" />
                  <span>
                    <span className="num-latn">{post.minutes}</span> {d.journal.min}
                  </span>
                </div>

                <h2 className="u-title mt-4 text-[clamp(2rem,4.6vw,3rem)] leading-[1.06] text-ink">
                  {post.title[lang]}
                </h2>

                <div className="mt-6 space-y-5">
                  {post.body.map((paragraph, i) => (
                    <p
                      key={i}
                      className={cn(
                        "leading-relaxed text-muted",
                        i === 0 ? "text-[1.02rem] text-ink/80" : "text-[0.94rem]",
                      )}
                    >
                      {paragraph[lang]}
                    </p>
                  ))}
                </div>

                <div className="hairline mt-9" />
                <div className="mt-6 flex items-center justify-between gap-4">
                  <p className="u-title text-[1.2rem] text-ink">{d.meta.brand}</p>
                  <Button variant="outline-ink" onClick={closeArticle}>
                    {d.journal.close}
                  </Button>
                </div>
              </div>
            </motion.article>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Back to top                                                        */
/* ------------------------------------------------------------------ */
export function BackToTop() {
  const { d } = useShop();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          key="back-to-top"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={d.aria.top}
          data-cursor="hover"
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.9 }}
          transition={{ duration: 0.5, ease: EASE_LUX }}
          className="fixed bottom-6 end-5 z-[110] inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e6cda3]/50 bg-[#0b0908]/90 text-[#e6cda3] backdrop-blur-md transition-colors duration-500 hover:bg-[#e6cda3] hover:text-[#17120e] md:bottom-8 md:end-8"
        >
          <ArrowUp className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}


