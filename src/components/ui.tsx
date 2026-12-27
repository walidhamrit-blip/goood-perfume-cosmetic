import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Heart, Plus, Star } from "lucide-react";
import { useShop } from "@/store/shop";
import { formatPrice } from "@/lib/i18n";
import type { BadgeId, Product } from "@/data/catalog";
import { cn } from "@/utils/cn";

export const EASE_LUX: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ------------------------------------------------------------------ */
/*  Scroll reveal                                                      */
/* ------------------------------------------------------------------ */
type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  duration?: number;
  amount?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 30,
  once = true,
  duration = 0.95,
  amount = 0.2,
}: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: reduce ? 0.001 : duration, delay, ease: EASE_LUX }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Word-by-word display reveal (stays RTL-safe)                       */
/* ------------------------------------------------------------------ */
export function WordsReveal({
  text,
  className,
  delay = 0,
  stagger = 0.055,
  once = true,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once, amount: 0.35 });
  const words = text.split(" ");
  return (
    <span ref={ref} className={cn("inline", className)}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden pb-[0.12em] align-bottom [margin-bottom:-0.12em]"
        >
          <motion.span
            className="inline-block"
            initial={false}
            animate={
              inView
                ? { y: "0%", opacity: 1 }
                : { y: reduce ? "0%" : "112%", opacity: reduce ? 0 : 1 }
            }
            transition={{
              duration: reduce ? 0.3 : 1.05,
              delay: delay + i * stagger,
              ease: EASE_LUX,
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Brand ornament                                                     */
/* ------------------------------------------------------------------ */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 24"
      className={cn("h-3 w-16", className)}
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M32 3c1.9 5 4.4 7.6 9.5 9-5.1 1.4-7.6 4-9.5 9-1.9-5-4.4-7.6-9.5-9 5.1-1.4 7.6-4 9.5-9Z" />
      <path d="M2 12h16M46 12h16" strokeLinecap="round" opacity="0.65" />
      <circle cx="22" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="42" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Section heading                                                    */
/* ------------------------------------------------------------------ */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  sub,
  align = "center",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  sub?: string;
  align?: "center" | "start";
  light?: boolean;
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col",
        centered ? "items-center text-center" : "items-start text-start",
        className,
      )}
    >
      {eyebrow && (
        <Reveal y={14} duration={0.8}>
          <p
            className={cn(
              "u-eyebrow flex items-center gap-3",
              light ? "text-goldlight/85" : "text-gold",
            )}
          >
            <span className="inline-block h-px w-7 bg-current opacity-60" />
            {eyebrow}
            <span className="inline-block h-px w-7 bg-current opacity-60" />
          </p>
        </Reveal>
      )}
      <h2
        className={cn(
          "u-title mt-5 text-[clamp(2.2rem,5.4vw,4.4rem)]",
          light ? "text-[#f6f0e6]" : "text-ink",
        )}
      >
        <WordsReveal text={title} />
        {accent && (
          <>
            {" "}
            <motion.span
              className="gold-text u-italic inline-block"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, delay: 0.28, ease: EASE_LUX }}
            >
              {accent}
            </motion.span>
          </>
        )}
      </h2>
      {sub && (
        <Reveal delay={0.22} y={18}>
          <p
            className={cn(
              "mt-5 max-w-xl text-[0.95rem] leading-relaxed",
              light ? "text-[#e8dfd1]/70" : "text-muted",
            )}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Buttons                                                            */
/* ------------------------------------------------------------------ */
type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "gold" | "outline-dark" | "outline-ink" | "outline-gold";
  className?: string;
  arrow?: boolean;
  icon?: ReactNode;
  type?: "button" | "submit";
  ariaLabel?: string;
};

export function Button({
  children,
  onClick,
  href,
  variant = "gold",
  className,
  arrow = false,
  icon,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "btn-lux group",
    variant === "gold" && "btn-gold",
    variant === "outline-dark" && "btn-outline-dark",
    variant === "outline-ink" && "btn-outline-ink",
    variant === "outline-gold" && "btn-outline-gold",
    className,
  );
  const inner = (
    <span>
      {children}
      {arrow && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
          strokeWidth={1.5}
        />
      )}
      {icon}
    </span>
  );
  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} aria-label={ariaLabel} data-cursor="hover">
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes} aria-label={ariaLabel} data-cursor="hover">
      {inner}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Rating                                                             */
/* ------------------------------------------------------------------ */
export function Stars({
  rating,
  reviews,
  className,
}: {
  rating: number;
  reviews?: number;
  className?: string;
}) {
  const { d } = useShop();
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-3 w-3",
              i < Math.round(rating) ? "fill-current text-gold" : "text-line",
            )}
            strokeWidth={1}
          />
        ))}
      </span>
      <span className="text-[0.7rem] tracking-[0.08em] text-muted">
        {rating.toFixed(1)}
        {typeof reviews === "number" && <span className="opacity-70"> ({reviews})</span>}
        <span className="sr-only"> {d.card.rating}</span>
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Price                                                              */
/* ------------------------------------------------------------------ */
export function Price({
  price,
  old,
  className,
  oldClassName,
}: {
  price: number;
  old?: number;
  className?: string;
  oldClassName?: string;
}) {
  const { lang } = useShop();
  return (
    <span className={cn("inline-flex items-baseline gap-2 whitespace-nowrap", className)}>
      <span className="text-[0.95rem] font-normal tracking-[0.04em] text-ink">
        {formatPrice(price, lang)}
      </span>
      {typeof old === "number" && old > price && (
        <span className={cn("text-[0.78rem] text-muted line-through", oldClassName)}>
          {formatPrice(old, lang)}
        </span>
      )}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Badges                                                             */
/* ------------------------------------------------------------------ */
export function Badge({ badge, className }: { badge: BadgeId; className?: string }) {
  const { d } = useShop();
  return (
    <span
      className={cn(
        "u-label inline-flex items-center px-2.5 py-1 text-[0.58rem] leading-none backdrop-blur-sm",
        badge === "new" && "bg-[#f3ece1] text-[#17120e]",
        badge === "best" && "bg-[#17120e] text-[#f3ece1]",
        badge === "limited" && "bg-gradient-to-r from-[#b78a52] to-[#e3c79a] text-[#17120e]",
        badge === "exclusive" && "border border-[#e3c79a] bg-black/40 text-[#ecd8b3]",
        className,
      )}
    >
      {d.card[badge]}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Count up                                                           */
/* ------------------------------------------------------------------ */
export function CountUp({
  value,
  duration = 1800,
  className,
}: {
  value: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Marquee                                                            */
/* ------------------------------------------------------------------ */
export function Marquee({
  items,
  className,
  itemClassName,
  fast = false,
}: {
  items: string[];
  className?: string;
  itemClassName?: string;
  fast?: boolean;
}) {
  const row = (
    <div className="flex shrink-0 items-center" aria-hidden="false">
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex shrink-0 items-center">
          <span
            className={cn(
              "u-title whitespace-nowrap px-7 text-[clamp(1.1rem,2.2vw,1.9rem)] italic md:px-10",
              itemClassName,
            )}
          >
            {item}
          </span>
          <Ornament className="h-3 w-12 shrink-0 opacity-70" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn("marquee-wrap w-full overflow-hidden", className)}>
      <div className={cn("marquee-track", fast && "marquee-fast")}>
        {row}
        <div aria-hidden="true" className="flex shrink-0">
          {row}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Product card                                                       */
/* ------------------------------------------------------------------ */
export function ProductCard({
  product,
  index = 0,
  className,
}: {
  product: Product;
  index?: number;
  className?: string;
}) {
  const { d, lang, openQuick, addToCart, wishlist, toggleWish, notify, dir } = useShop();
  const [justAdded, setJustAdded] = useState(false);
  const wished = wishlist.includes(product.id);
  const catLabel = d.products.filters[product.cat];

  const handleAdd = () => {
    addToCart(product.id, product.shades ? 0 : undefined, 1);
    notify(d.toast.added.replace("{name}", product.name[lang]));
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const handleWish = () => {
    const added = toggleWish(product.id);
    notify((added ? d.toast.wish : d.toast.wishOff).replace("{name}", product.name[lang]));
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.35, ease: EASE_LUX } }}
      transition={{ duration: 0.9, delay: (index % 4) * 0.09, ease: EASE_LUX }}
      className={cn("group relative flex flex-col", className)}
    >
      <div className="relative overflow-hidden bg-elev" data-cursor="hover">
        <div className="aspect-[4/5] w-full overflow-hidden">
          <img
            src={product.img}
            alt={product.name[lang]}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: product.position ?? "50% 50%" }}
            className="h-full w-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.09]"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

        <button
          type="button"
          onClick={() => openQuick(product.id)}
          className="absolute inset-0 z-10"
          aria-label={`${d.card.quick} — ${product.name[lang]}`}
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between p-4">
          {product.badge ? <Badge badge={product.badge} /> : <span />}
          <button
            type="button"
            onClick={handleWish}
            className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-sm transition-all duration-500 hover:bg-[#f3ece1] hover:text-[#17120e]"
            aria-label={wished ? d.card.wishRemove : d.card.wish}
            aria-pressed={wished}
          >
            <Heart className={cn("h-4 w-4", wished && "fill-current text-[#e3c79a]")} strokeWidth={1.4} />
          </button>
        </div>

        <div
          className={cn(
            "absolute inset-x-0 bottom-0 z-20 flex translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:translate-y-full md:group-hover:translate-y-0",
          )}
        >
          <button
            type="button"
            onClick={handleAdd}
            className="u-label flex w-full items-center justify-center gap-2 bg-[#f4eee5] px-4 py-3.5 text-[#17120e] transition-colors duration-500 hover:bg-[#17120e] hover:text-[#f4eee5]"
          >
            {justAdded ? (
              <Check className="h-4 w-4" strokeWidth={1.6} />
            ) : (
              <Plus className="h-4 w-4" strokeWidth={1.6} />
            )}
            {justAdded ? d.card.added : d.card.add}
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4 md:pt-5">
        <p className="u-eyebrow text-gold">{catLabel}</p>
        <h3 className="u-title mt-2 text-[1.2rem] leading-tight text-ink md:text-[1.5rem]">
          {product.name[lang]}
        </h3>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
          <Stars rating={product.rating} reviews={product.reviews} />
          <Price price={product.price} old={product.old} />
        </div>
        <button
          type="button"
          onClick={() => openQuick(product.id)}
          className="link-line u-label mt-3.5 self-start text-[0.6rem] text-muted transition-colors duration-500 hover:text-gold"
          dir={dir}
        >
          {d.card.quick}
        </button>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Small hook: media query                                            */
/* ------------------------------------------------------------------ */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = () => setMatches(mq.matches);
    handler();
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);
  return matches;
}
