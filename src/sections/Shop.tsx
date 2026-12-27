import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MessageCircle,
  Quote,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { useShop } from "@/store/shop";
import { categoryPanels, posts, products, type CategoryId } from "@/data/catalog";
import { Button, CountUp, EASE_LUX, ProductCard, Reveal, SectionHeading } from "@/components/ui";
import { cn } from "@/utils/cn";

/* ================================================================== */
/*  Products — filterable grid                                        */
/* ================================================================== */
type FilterId = "all" | CategoryId;
const FILTER_ORDER: FilterId[] = ["all", "lips", "eyes", "complexion", "rituals", "fragrance"];

export function ProductsSection() {
  const { d } = useShop();
  const [filter, setFilter] = useState<FilterId>("all");
  const filtered = useMemo(
    () => (filter === "all" ? products : products.filter((p) => p.cat === filter)),
    [filter],
  );

  return (
    <section
      id="boutique"
      className="relative bg-paper py-24 transition-colors duration-700 md:py-32 lg:py-36"
    >
      <div className="shell">
        <SectionHeading
          eyebrow={d.products.eyebrow}
          title={d.products.title}
          accent={d.products.titleAccent}
          sub={d.products.sub}
        />

        <div className="mt-12 flex flex-col gap-2 md:mt-14 md:flex-row md:items-end md:justify-between">
          <div
            className="no-scrollbar -mx-1 flex items-center gap-0.5 overflow-x-auto px-1"
            role="tablist"
            aria-label={d.nav.boutique}
          >
            {FILTER_ORDER.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "u-label relative shrink-0 px-4 pb-4 pt-2 text-[0.62rem] transition-colors duration-500",
                    active ? "text-gold" : "text-muted hover:text-ink",
                  )}
                >
                  {d.products.filters[f]}
                  {active && (
                    <motion.span
                      layoutId="product-tab"
                      className="absolute inset-x-3 bottom-0 h-[2px] bg-gold"
                      transition={{ duration: 0.6, ease: EASE_LUX }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <p className="u-eyebrow hidden pb-4 text-[0.55rem] text-muted md:block">
            <span className="num-latn">{String(filtered.length).padStart(2, "0")}</span>{" "}
            {d.products.count}
          </p>
        </div>

        <div className="hairline mt-0" />

        <motion.div
          layout
          className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:mt-16 md:gap-x-8 lg:grid-cols-4 lg:gap-y-16"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  Le rituel d'or — offer + countdown + parallax                     */
/* ================================================================== */
export function PromoRitual() {
  const { d } = useShop();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallax = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  const deadline = useRef(Date.now() + 1000 * 60 * (60 * 57 + 41));
  const [remaining, setRemaining] = useState({ days: 2, hours: 9, minutes: 41, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, deadline.current - Date.now());
      const s = Math.floor(diff / 1000);
      setRemaining({
        days: Math.floor(s / 86400),
        hours: Math.floor((s % 86400) / 3600),
        minutes: Math.floor((s % 3600) / 60),
        seconds: s % 60,
      });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells = [
    { v: remaining.days, l: d.promo.days },
    { v: remaining.hours, l: d.promo.hours },
    { v: remaining.minutes, l: d.promo.minutes },
    { v: remaining.seconds, l: d.promo.seconds },
  ];
  const offValue = Number(d.promo.off) || 40;

  return (
    <section
      id="rituels"
      ref={sectionRef}
      className="relative overflow-hidden bg-elev/50 py-24 transition-colors duration-700 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 end-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(193,154,102,.2),transparent_65%)]"
      />

      <div className="shell relative grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
        {/* ---------- Copy ---------- */}
        <div className="order-2 lg:order-1">
          <SectionHeading
            align="start"
            eyebrow={d.promo.eyebrow}
            title={d.promo.title}
            sub={d.promo.desc}
          />

          <Reveal delay={0.12} y={24} className="mt-9">
            <div className="flex flex-wrap items-end gap-x-9 gap-y-6">
              <div className="flex items-start">
                <span className="u-title num-latn text-[clamp(3.6rem,9vw,6.2rem)] leading-[0.78] text-gold">
                  −
                  <CountUp value={offValue} />
                </span>
                <span className="u-title mt-1.5 text-[1.6rem] text-gold">%</span>
              </div>
              <div className="pb-1.5">
                <p className="u-label text-muted">{d.promo.offLabel}</p>
                <p className="mt-2 flex items-baseline gap-3">
                  <span className="u-title num-latn text-[2rem] leading-none text-ink">
                    {d.promo.newPrice}
                  </span>
                  <span className="num-latn text-[0.95rem] text-muted line-through">
                    {d.promo.oldPrice}
                  </span>
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.18} y={24} className="mt-9">
            <div className="flex items-center gap-2 sm:gap-3">
              {cells.map((cell, i) => (
                <div key={cell.l} className="flex items-center gap-2 sm:gap-3">
                  <div className="flex min-w-[58px] flex-col items-center border border-line bg-surface px-3 py-2.5 sm:min-w-[76px] sm:px-4 sm:py-3">
                    <span className="u-title num-latn text-[1.6rem] leading-none text-ink sm:text-[1.9rem]">
                      {String(cell.v).padStart(2, "0")}
                    </span>
                    <span className="u-eyebrow mt-2 text-[0.48rem] text-muted sm:text-[0.52rem]">
                      {cell.l}
                    </span>
                  </div>
                  {i < cells.length - 1 && (
                    <span className="u-title hidden text-[1.3rem] text-gold/50 sm:inline">:</span>
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.24} y={22} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button variant="gold" href="#boutique" arrow>
              {d.promo.cta}
            </Button>
            <p className="u-eyebrow flex items-center gap-2 text-[0.52rem] text-muted">
              <Clock className="h-3.5 w-3.5 text-gold" strokeWidth={1.4} />
              {d.promo.note}
            </p>
          </Reveal>
        </div>

        {/* ---------- Visual ---------- */}
        <div className="relative order-1 lg:order-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 border border-goldsoft/40 md:-inset-5"
          />
          <div className="relative aspect-[4/3] overflow-hidden bg-elev sm:aspect-[16/11] lg:aspect-[4/5]">
            <motion.img
              src="images/promo-1.jpg"
              alt={d.promo.title}
              loading="lazy"
              decoding="async"
              style={{ y: reduce ? 0 : parallax, objectPosition: "66% 50%" }}
              className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0807]/40 via-transparent to-transparent" />
          </div>

          {/* rotating seal */}
          <div className="absolute -top-8 -start-6 hidden h-28 w-28 items-center justify-center rounded-full border border-goldsoft/40 bg-paper shadow-[0_18px_45px_-20px_rgba(10,8,6,.55)] sm:flex md:-top-11 md:-start-9 md:h-32 md:w-32">
            <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full text-gold">
              <defs>
                <path
                  id="promo-seal"
                  d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                />
              </defs>
              <text fill="currentColor" fontSize="9" letterSpacing="1.2">
                <textPath href="#promo-seal" textLength="276" lengthAdjust="spacing">
                  {d.promo.circ.toUpperCase()}
                </textPath>
              </text>
            </svg>
            <Sparkles className="relative h-6 w-6 text-gold" strokeWidth={1.2} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  Services strip                                                    */
/* ================================================================== */
const SERVICE_ICONS = [Truck, RotateCcw, MessageCircle, ShieldCheck];

export function ServicesStrip() {
  const { d } = useShop();
  return (
    <section aria-label={d.services[0].t} className="border-y border-line bg-surface transition-colors duration-700">
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-9 py-12 md:py-14 lg:grid-cols-4">
        {d.services.map((service, i) => {
          const Icon = SERVICE_ICONS[i] ?? Truck;
          return (
            <Reveal key={service.t} delay={i * 0.07} y={22} className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-goldsoft/45 text-gold">
                <Icon className="h-5 w-5" strokeWidth={1.3} />
              </span>
              <div>
                <h3 className="u-title text-[1.12rem] leading-tight text-ink md:text-[1.3rem]">
                  {service.t}
                </h3>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted md:text-[0.85rem]">
                  {service.d}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ================================================================== */
/*  Categories — expanding panels                                     */
/* ================================================================== */
export function CategoriesSection() {
  const { d } = useShop();

  return (
    <section className="relative bg-paper py-24 transition-colors duration-700 md:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow={d.categories.eyebrow}
          title={d.categories.title}
          accent={d.categories.titleAccent}
          sub={d.categories.sub}
        />

        <div className="mt-14 flex flex-col gap-3 md:h-[560px] md:flex-row lg:mt-20 lg:h-[620px]">
          {categoryPanels.map((panel, i) => {
            const label = d.products.filters[panel.id];
            const items = products.filter((p) => p.cat === panel.id);
            return (
              <motion.a
                key={panel.id}
                href="#boutique"
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.95, delay: i * 0.08, ease: EASE_LUX }}
                className="group relative block h-[280px] overflow-hidden md:h-auto md:min-w-0 md:flex-1 md:transition-[flex-grow] md:duration-[900ms] md:ease-[cubic-bezier(0.16,1,0.3,1)] md:hover:flex-[2.1]"
                aria-label={`${d.categories.discover} — ${label}`}
                data-cursor="hover"
              >
                <img
                  src={panel.img}
                  alt={label}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: panel.position }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080605]/90 via-[#080605]/25 to-[#080605]/5 transition-opacity duration-700 group-hover:from-[#080605]/95" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-white/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 md:p-7">
                  <div className="min-w-0">
                    <p className="u-eyebrow flex items-center gap-2 text-[0.52rem] text-[#e6cda3]">
                      <span className="num-latn">{String(i + 1).padStart(2, "0")}</span>
                      <span className="inline-block h-px w-5 bg-current opacity-60" />
                      <span className="num-latn">{items.length}</span> {d.categories.pieces}
                    </p>
                    <h3 className="u-title mt-2 text-[1.9rem] leading-none text-[#f8f3ea] md:text-[2.2rem]">
                      {label}
                    </h3>
                    <span className="u-label mt-3 inline-flex translate-y-2 items-center gap-2 text-[0.58rem] text-[#f3ead9]/85 opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
                      {d.categories.discover}
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.5} />
                    </span>
                  </div>
                  <span className="mb-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-[#f3ead9] transition-all duration-700 group-hover:border-[#e6cda3] group-hover:bg-[#e6cda3] group-hover:text-[#17120e]">
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  Testimonials — cinematic dark band                                */
/* ================================================================== */
export function TestimonialsSection() {
  const { d } = useShop();
  const items = d.testi.items;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % items.length), 6800);
    return () => window.clearTimeout(id);
  }, [index, paused, items.length]);

  const go = (n: number) => setIndex(((n % items.length) + items.length) % items.length);
  const current = items[index];

  return (
    <section
      className="relative isolate overflow-hidden bg-[#0b0908] py-24 text-[#f4eee5] md:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 end-[-12%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(214,178,124,.2),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 start-[-14%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(214,178,124,.12),transparent_65%)]"
      />

      <div className="shell relative">
        <SectionHeading
          light
          eyebrow={d.testi.eyebrow}
          title={d.testi.title}
          accent={d.testi.titleAccent}
          sub={d.testi.sub}
        />

        <div className="relative mx-auto mt-12 max-w-4xl md:mt-16">
          <Quote
            aria-hidden="true"
            className="mx-auto mb-6 h-9 w-9 text-[#e6cda3]/50 rtl:-scale-x-100"
            strokeWidth={1}
          />

          <div className="relative flex min-h-[300px] items-start justify-center sm:min-h-[250px] md:min-h-[230px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: 26, filter: "blur(7px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -18, filter: "blur(7px)" }}
                transition={{ duration: 0.85, ease: EASE_LUX }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.14}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(index + 1);
                  else if (info.offset.x > 70) go(index - 1);
                }}
                className="w-full cursor-grab active:cursor-grabbing"
              >
                <p className="u-title text-center text-[clamp(1.35rem,3.2vw,2.3rem)] leading-[1.4] text-[#f6efe3]">
                  « {current.quote} »
                </p>
                <footer className="mt-8 flex flex-col items-center gap-2 text-center">
                  <span className="flex items-center gap-1" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#e3c79a] text-[#e3c79a]"
                        strokeWidth={1}
                      />
                    ))}
                  </span>
                  <p className="u-title mt-1 text-[1.35rem] text-[#f8f3ea]">{current.name}</p>
                  <p className="u-eyebrow text-[0.52rem] text-[#e8dfd1]/55">
                    {current.role} · <span className="text-[#e6cda3]">{d.testi.verified}</span>
                  </p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-9 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label={d.aria.prev}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#f4eee5] transition-all duration-500 hover:border-[#e6cda3] hover:bg-[#e6cda3] hover:text-[#17120e]"
            >
              <ChevronLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-2">
              {items.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`${d.testi.eyebrow} — ${item.name}`}
                  aria-current={i === index}
                  className={cn(
                    "u-title num-latn flex h-10 w-10 items-center justify-center rounded-full border text-[0.8rem] transition-all duration-500",
                    i === index
                      ? "border-[#e6cda3] bg-[#e6cda3] text-[#17120e]"
                      : "border-white/20 text-[#e8dfd1]/65 hover:border-[#e6cda3]/60 hover:text-white",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label={d.aria.next}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#f4eee5] transition-all duration-500 hover:border-[#e6cda3] hover:bg-[#e6cda3] hover:text-[#17120e]"
            >
              <ChevronRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  Essence banner — full-bleed parallax                              */
/* ================================================================== */
export function BannerSection() {
  const { d, dir } = useShop();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const parallax = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[#0a0807] text-[#f6f0e6] md:min-h-[640px]"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 -top-[10%] h-[120%]"
        style={{ y: reduce ? 0 : parallax }}
      >
        <img
          src="images/p-perfume.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ objectPosition: "50% 42%" }}
          className="h-full w-full scale-[1.06] object-cover opacity-75"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            dir === "rtl"
              ? "linear-gradient(270deg, rgba(8,6,5,.96) 0%, rgba(8,6,5,.88) 38%, rgba(8,6,5,.45) 72%, rgba(8,6,5,.25) 100%)"
              : "linear-gradient(90deg, rgba(8,6,5,.96) 0%, rgba(8,6,5,.88) 38%, rgba(8,6,5,.45) 72%, rgba(8,6,5,.25) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_68%_45%,rgba(214,178,124,.2),transparent_58%)]"
      />

      {/* ghost wordmark */}
      <span
        aria-hidden="true"
        className="u-title pointer-events-none absolute -bottom-8 end-3 hidden select-none text-[clamp(7rem,16vw,15rem)] leading-none text-white/[0.055] lg:block"
      >
        {d.footer.wordmark}
      </span>

      <div className="shell relative z-10 py-24 md:py-28">
        <div className="max-w-2xl">
          <SectionHeading
            light
            align="start"
            eyebrow={d.banner.eyebrow}
            title={d.banner.title}
            accent={d.banner.titleAccent}
            sub={d.banner.sub}
          />
          <Reveal delay={0.2} className="mt-10">
            <Button variant="gold" href="#boutique" arrow>
              {d.banner.cta}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  Journal                                                           */
/* ================================================================== */
export function JournalSection() {
  const { d, lang, openArticle } = useShop();

  return (
    <section id="journal" className="relative bg-paper py-24 transition-colors duration-700 md:py-32">
      <div className="shell">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            align="start"
            eyebrow={d.journal.eyebrow}
            title={d.journal.title}
            accent={d.journal.titleAccent}
            sub={d.journal.sub}
            className="max-w-2xl"
          />
          <Reveal delay={0.2}>
            <a
              href="#journal"
              className="link-line u-label inline-flex items-center gap-2 text-[0.6rem] text-muted transition-colors duration-500 hover:text-gold"
            >
              {d.journal.all}
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.5} />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-7 gap-y-14 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {posts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 42 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.95, delay: i * 0.1, ease: EASE_LUX }}
              className="group flex flex-col"
            >
              <button
                type="button"
                onClick={() => openArticle(post.id)}
                aria-label={`${d.journal.read} — ${post.title[lang]}`}
                className="relative block w-full overflow-hidden text-start"
                data-cursor="hover"
              >
                <span className="block aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={post.img}
                    alt={post.title[lang]}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                  />
                </span>
                <span className="u-label absolute top-4 start-4 bg-[#f4eee5]/95 px-3 py-1.5 text-[0.55rem] text-[#17120e]">
                  {post.cat[lang]}
                </span>
                <span className="absolute inset-0 flex items-center justify-center bg-[#080605]/25 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/50 text-[#f6f0e6] backdrop-blur-sm">
                    <ArrowUpRight
                      className="h-5 w-5 transition-transform duration-700 group-hover:translate-x-1 group-hover:-translate-y-1 rtl:-scale-x-100"
                      strokeWidth={1.4}
                    />
                  </span>
                </span>
              </button>

              <div className="mt-5 flex flex-1 flex-col">
                <div className="u-eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.52rem] text-muted">
                  <span>{post.date[lang]}</span>
                  <span className="inline-block h-px w-5 bg-line" />
                  <span>
                    <span className="num-latn">{post.minutes}</span> {d.journal.min}
                  </span>
                </div>

                <h3 className="u-title mt-3 text-[1.7rem] leading-[1.12] text-ink md:text-[1.9rem]">
                  {post.title[lang]}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
                  {post.excerpt[lang]}
                </p>

                <button
                  type="button"
                  onClick={() => openArticle(post.id)}
                  className="link-line u-label mt-5 inline-flex items-center gap-2 self-start text-[0.6rem] text-gold"
                >
                  {d.journal.read}
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.5} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
