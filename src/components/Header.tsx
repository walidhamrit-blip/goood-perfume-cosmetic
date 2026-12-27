import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Film,
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
  X,
} from "lucide-react";
import { useShop } from "@/store/shop";
import { LANGS } from "@/lib/i18n";
import { cn } from "@/utils/cn";
import { EASE_LUX } from "@/components/ui";

const LINKS = [
  { id: "accueil", key: "home" },
  { id: "maison", key: "maison" },
  { id: "boutique", key: "boutique" },
  { id: "rituels", key: "rituels" },
  { id: "journal", key: "journal" },
  { id: "contact", key: "contact" },
] as const;

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 4.5c4.6 6.4 4.6 13.2 0 19.4-4.6-6.2-4.6-13 0-19.4Z" />
      <path d="M6.4 13.6c5.6 1.2 10 4.8 12.2 10.4-5.8-.2-10-3.8-12.2-10.4Z" />
      <path d="M33.6 13.6c-5.6 1.2-10 4.8-12.2 10.4 5.8-.2 10-3.8 12.2-10.4Z" />
      <path d="M12.8 28.8c3.6-1.4 6.8.8 7.2 5.4-4.4-.2-6.8-2-7.2-5.4Z" />
      <path d="M27.2 28.8c-3.6-1.4-6.8.8-7.2 5.4 4.4-.2 6.8-2 7.2-5.4Z" />
      <circle cx="20" cy="20.5" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LangGroup({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const { lang, setLang, d } = useShop();
  return (
    <div
      role="group"
      aria-label={d.header.langLabel}
      className={cn(
        "flex items-center gap-0.5 rounded-full border p-0.5",
        tone === "dark" ? "border-white/15" : "border-line",
        className,
      )}
    >
      {LANGS.map((l) => {
        const isActive = lang === l.id;
        const activeTone = tone === "dark" ? "bg-[#d9b783] text-[#17120e]" : "bg-ink text-paper";
        const idleTone =
          tone === "dark" ? "text-[#e8dfd1]/70 hover:text-white" : "text-muted hover:text-ink";
        return (
          <button
            key={l.id}
            type="button"
            onClick={() => setLang(l.id)}
            aria-pressed={isActive}
            title={l.label}
            className={cn(
              "rounded-full px-2.5 py-1 text-[0.58rem] tracking-[0.16em] transition-colors duration-500",
              isActive ? activeTone : idleTone,
            )}
          >
            {l.short}
          </button>
        );
      })}
    </div>
  );
}

function Wordmark({ size = "md" }: { size?: "md" | "lg" }) {
  const { d } = useShop();
  return (
    <span className="flex flex-col leading-none">
      <span
        className={cn(
          "u-title logo-word",
          size === "md" ? "text-[1.3rem] md:text-[1.45rem]" : "text-[1.5rem]",
        )}
      >
        {d.meta.brand}
      </span>
      <span className="u-eyebrow mt-1.5 block text-[0.48rem] opacity-60">{d.meta.tagline}</span>
    </span>
  );
}

export function Header() {
  const shop = useShop();
  const {
    d,
    lang,
    theme,
    toggleTheme,
    count,
    wishlist,
    setSearchOpen,
    setCartOpen,
    menuOpen,
    setMenuOpen,
    cinema,
    setCinema,
  } = shop;

  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("accueil");
  const [ann, setAnn] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setAnn((a) => (a + 1) % d.announcement.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [d.announcement.length]);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => !!el,
    );
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, setMenuOpen]);

  const light = !scrolled; // header sits over the dark hero

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* ---------- Announcement / settings bar ---------- */}
      <motion.div
        initial={false}
        animate={{ height: scrolled ? 0 : 38, opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.65, ease: EASE_LUX }}
        className="overflow-hidden bg-[#0b0908] text-[#e9e0d3]"
        aria-hidden={scrolled ? true : undefined}
      >
        {!scrolled && (
        <div className="shell flex h-[38px] items-center justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <span className="pulse-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9b783]" />
            <div className="relative h-4 min-w-0 flex-1 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={`${lang}-${ann}`}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE_LUX }}
                  className="u-eyebrow absolute inset-0 truncate text-[0.55rem] text-[#e8dfd1]/75"
                >
                  {d.announcement[ann]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <LangGroup tone="dark" />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={d.aria.theme}
              title={theme === "dark" ? d.header.themeLight : d.header.themeDark}
              className="icon-btn h-7 w-7 text-[#e8dfd1]/75 hover:bg-white/10 hover:text-white"
            >
              {theme === "dark" ? (
                <Sun className="h-[15px] w-[15px]" strokeWidth={1.4} />
              ) : (
                <Moon className="h-[15px] w-[15px]" strokeWidth={1.4} />
              )}
            </button>
            <button
              type="button"
              onClick={() => setCinema(!cinema)}
              aria-pressed={cinema}
              aria-label={cinema ? d.header.cinemaOn : d.header.cinema}
              title={cinema ? d.header.cinemaOn : d.header.cinema}
              className={cn(
                "flex h-7 items-center gap-2 rounded-full border px-2.5 text-[0.55rem] tracking-[0.18em] uppercase transition-all duration-500",
                cinema
                  ? "border-[#d9b783] bg-[#d9b783] text-[#17120e]"
                  : "border-white/15 text-[#e8dfd1]/75 hover:border-[#d9b783]/60 hover:text-white",
              )}
            >
              <Film className="h-[14px] w-[14px]" strokeWidth={1.4} />
              <span className="u-eyebrow hidden text-[0.52rem] sm:inline">{d.header.cinema}</span>
            </button>
          </div>
        </div>
        )}
      </motion.div>

      {/* ---------- Main bar ---------- */}
      <div
        className={cn(
          "transition-[background-color,border-color,backdrop-filter] duration-700",
          scrolled
            ? "border-b border-line bg-paper/85 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-black/45 to-transparent",
        )}
      >
        <div
          className={cn(
            "shell flex h-[74px] items-center justify-between gap-4 transition-colors duration-700 md:h-[88px]",
            light ? "text-[#f6f0e6]" : "text-ink",
          )}
        >
          {/* start: burger + logo */}
          <div className="flex items-center gap-2 md:gap-4">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="icon-btn lg:hidden"
              aria-label={d.aria.menu}
              aria-expanded={menuOpen}
            >
              <Menu className="h-5 w-5" strokeWidth={1.3} />
            </button>
            <a
              href="#accueil"
              className="group flex items-center gap-3"
              aria-label={`${d.meta.brand} — ${d.nav.home}`}
            >
              <span
                className={cn(
                  "transition-[color,transform] duration-700 group-hover:rotate-[18deg]",
                  light ? "text-[#e6cda3]" : "text-gold",
                )}
              >
                <LogoMark className="h-8 w-8 md:h-9 md:w-9" />
              </span>
              <Wordmark />
            </a>
          </div>

          {/* center: navigation */}
          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label={d.header.menuTitle}>
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                data-active={active === l.id}
                className={cn(
                  "link-line u-label text-[0.62rem] transition-colors duration-500 hover:text-gold data-[active=true]:text-gold",
                  light ? "text-[#f6f0e6]/85" : "text-ink/75",
                )}
              >
                {d.nav[l.key]}
              </a>
            ))}
          </nav>

          {/* end: actions */}
          <div className="flex items-center gap-0.5 md:gap-1.5">
            {scrolled && (
              <LangGroup tone="light" className="me-1 hidden xl:flex" />
            )}
            {scrolled && (
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={d.aria.theme}
                title={theme === "dark" ? d.header.themeLight : d.header.themeDark}
                className="icon-btn hidden md:inline-flex"
              >
                {theme === "dark" ? (
                  <Sun className="h-[18px] w-[18px]" strokeWidth={1.4} />
                ) : (
                  <Moon className="h-[18px] w-[18px]" strokeWidth={1.4} />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="icon-btn"
              aria-label={d.aria.search}
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.4} />
            </button>
            <a href="#contact" className="icon-btn hidden md:inline-flex" aria-label={d.aria.account}>
              <User className="h-[18px] w-[18px]" strokeWidth={1.4} />
            </a>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="icon-btn"
              aria-label={d.aria.wishlist}
              data-count={wishlist.length}
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.4} />
              {wishlist.length > 0 && (
                <span className="num-latn absolute -top-0.5 -end-0.5 inline-flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-gold px-1 text-[0.58rem] font-medium text-paper">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="icon-btn"
              aria-label={`${d.aria.bag} (${count})`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.4} />
              <span>
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE_LUX }}
                    className={cn(
                      "num-latn absolute -top-0.5 -end-0.5 inline-flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[0.58rem] font-medium",
                      count > 0 ? "bg-gold text-paper" : "bg-line text-ink",
                    )}
                  >
                    {count}
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ---------- Mobile menu ---------- */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.85, ease: EASE_LUX }}
            className="fixed inset-0 z-[85] flex flex-col bg-[#0b0908] text-[#f4eee5] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={d.header.menuTitle}
          >
            <div className="shell flex h-[74px] shrink-0 items-center justify-between">
              <span className="flex items-center gap-3">
                <LogoMark className="h-8 w-8 text-gold" />
                <Wordmark />
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="icon-btn border border-white/15 text-[#f4eee5] hover:bg-white/10"
                aria-label={d.aria.close}
              >
                <X className="h-5 w-5" strokeWidth={1.3} />
              </button>
            </div>

            <nav className="shell no-scrollbar flex flex-1 flex-col justify-center overflow-y-auto py-6">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + i * 0.07, duration: 0.85, ease: EASE_LUX }}
                  className="u-title flex items-baseline gap-4 border-b border-white/10 py-3.5 text-[clamp(1.9rem,7vw,2.6rem)] text-[#f6f0e6]"
                >
                  <span className="u-eyebrow num-latn w-7 shrink-0 text-[0.55rem] text-goldlight/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {d.nav[l.key]}
                </motion.a>
              ))}
            </nav>

            <div className="shell shrink-0 space-y-4 border-t border-white/10 py-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <LangGroup tone="dark" />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="u-label flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-[0.58rem] text-[#e8dfd1]/80 transition-colors duration-500 hover:border-[#d9b783]/60 hover:text-white"
                  >
                    {theme === "dark" ? (
                      <Sun className="h-3.5 w-3.5" strokeWidth={1.4} />
                    ) : (
                      <Moon className="h-3.5 w-3.5" strokeWidth={1.4} />
                    )}
                    {theme === "dark" ? d.header.themeLight : d.header.themeDark}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCinema(!cinema)}
                    aria-pressed={cinema}
                    className={cn(
                      "u-label flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.58rem] transition-colors duration-500",
                      cinema
                        ? "border-[#d9b783] bg-[#d9b783] text-[#17120e]"
                        : "border-white/15 text-[#e8dfd1]/80 hover:border-[#d9b783]/60 hover:text-white",
                    )}
                  >
                    <Film className="h-3.5 w-3.5" strokeWidth={1.4} />
                    {d.header.cinema}
                  </button>
                </div>
              </div>
              <p className="u-eyebrow flex items-center gap-2 text-[0.52rem] text-[#e8dfd1]/45">
                <ChevronDown className="h-3 w-3" strokeWidth={1.4} />
                {d.header.menuNote}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
