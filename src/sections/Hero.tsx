import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from "lucide-react";
import { useShop } from "@/store/shop";
import { heroSlides } from "@/data/catalog";
import { Button, EASE_LUX } from "@/components/ui";
import { cn } from "@/utils/cn";

const INTERVAL = 7200;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.12 } },
  exit: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
};

const lineInner: Variants = {
  hidden: { y: "112%" },
  show: { y: "0%", transition: { duration: 1.2, ease: EASE_LUX } },
  exit: { y: "-112%", transition: { duration: 0.55, ease: EASE_LUX } },
};

const fade: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE_LUX } },
  exit: { opacity: 0, y: -14, transition: { duration: 0.45, ease: EASE_LUX } },
};

export function Hero() {
  const { d, dir } = useShop();
  const slides = d.hero.slides;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [nonce, setNonce] = useState(0);
  const reduce = useReducedMotion();

  const go = useCallback(
    (next: number) => {
      const total = slides.length;
      setIndex(((next % total) + total) % total);
      setNonce((n) => n + 1);
    },
    [slides.length],
  );

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setTimeout(() => {
      setIndex((i) => (i + 1) % slides.length);
      setNonce((n) => n + 1);
    }, INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, nonce, paused, reduce, slides.length]);

  const slide = slides[index];
  const visual = heroSlides[index] ?? heroSlides[0];
  const rtl = dir === "rtl";

  return (
    <section
      id="accueil"
      aria-label={d.meta.brand}
      className="relative isolate h-[100svh] min-h-[660px] w-full overflow-hidden bg-[#0a0807] text-[#f6f0e6]"
    >
      {/* -------- Backdrop slides (crossfade + Ken Burns) -------- */}
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.3 : 1.5, ease: "easeInOut" }}
        >
          <img
            src={visual.img}
            alt=""
            aria-hidden="true"
            fetchPriority={index === 0 ? "high" : "low"}
            decoding="async"
            style={{ objectPosition: visual.position }}
            className={cn(
              "h-full w-full object-cover",
              !reduce ? "ken" : "scale-[1.03]",
            )}
          />
        </motion.div>
      </AnimatePresence>

      {/* -------- Cinematic grading -------- */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: rtl
            ? "linear-gradient(270deg, rgba(8,6,5,.9) 0%, rgba(8,6,5,.62) 34%, rgba(8,6,5,.16) 62%, rgba(8,6,5,.05) 100%)"
            : "linear-gradient(90deg, rgba(8,6,5,.9) 0%, rgba(8,6,5,.62) 34%, rgba(8,6,5,.16) 62%, rgba(8,6,5,.05) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#080605] via-transparent to-[#080605]/60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_45%,rgba(6,4,3,.55)_100%)]"
      />

      {/* -------- Floating edition badge -------- */}
      <motion.div
        initial={{ opacity: 0, x: rtl ? -24 : 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 1.1, ease: EASE_LUX }}
        className="float-slow absolute end-6 top-[22%] z-20 hidden items-center gap-2.5 border border-white/20 bg-white/[0.06] px-4 py-2.5 backdrop-blur-md lg:inline-flex xl:end-12"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#e6cda3]" strokeWidth={1.3} />
        <span className="u-eyebrow text-[0.55rem] text-[#f3ead9]/90">{d.hero.badge}</span>
      </motion.div>

      {/* -------- Content -------- */}
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex-1" />
        <div className="shell">
          <div className="max-w-[54rem] pb-28 md:pb-32 lg:pb-36">
            <AnimatePresence mode="wait">
              <motion.div key={`${index}-${nonce}`} variants={container} initial="hidden" animate="show" exit="exit">
                <motion.p
                  variants={fade}
                  className="u-eyebrow flex items-center gap-3 text-[#e6cda3]"
                >
                  <span className="inline-block h-px w-9 bg-current opacity-70" />
                  {slide.eyebrow}
                </motion.p>

                <h1 className="u-title mt-5 text-[clamp(2.7rem,8.4vw,7.4rem)] text-[#f8f3ea]">
                  <span className="block overflow-hidden pb-[0.06em]">
                    <motion.span variants={lineInner} className="block">
                      {slide.title1}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden pb-[0.1em]">
                    <motion.span variants={lineInner} className="gold-text u-italic block">
                      {slide.title2}
                    </motion.span>
                  </span>
                </h1>

                <motion.p
                  variants={fade}
                  className="mt-6 max-w-[30rem] text-[0.95rem] leading-relaxed text-[#e8dfd1]/80 md:text-[1rem]"
                >
                  {slide.sub}
                </motion.p>

                <motion.div variants={fade} className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
                  <Button variant="gold" href="#boutique" arrow>
                    {slide.cta}
                  </Button>
                  <Button variant="outline-dark" href="#contact">
                    {slide.cta2}
                  </Button>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* -------- Bottom control bar -------- */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="shell flex items-end justify-between gap-4 pb-7 md:pb-9">
          <a
            href="#nouveautes"
            className="group inline-flex items-center gap-3 text-[#e8dfd1]/70 transition-colors duration-500 hover:text-white"
          >
            <span className="relative block h-9 w-px overflow-hidden bg-white/25">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-[#e6cda3]"
                animate={{ y: ["-110%", "210%"] }}
                transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
              />
            </span>
            <span className="u-eyebrow text-[0.55rem]">{d.hero.scroll}</span>
          </a>

          <div className="flex items-center gap-4 md:gap-7">
            <div dir="ltr" className="hidden items-baseline gap-1.5 sm:flex">
              <span className="num-latn u-title text-[1.9rem] leading-none text-[#f6f0e6]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="num-latn text-[0.66rem] tracking-[0.2em] text-white/45">
                / {String(slides.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`${d.hero.chapter} ${i + 1}`}
                  aria-current={i === index}
                  className="group relative block h-6 w-9 md:w-14"
                >
                  <span className="absolute inset-x-0 top-1/2 block h-px -translate-y-1/2 bg-white/25 transition-colors duration-500 group-hover:bg-white/50" />
                  {i === index && (
                    <motion.span
                      key={`bar-${nonce}`}
                      className="absolute inset-x-0 top-1/2 block h-[2px] -translate-y-1/2 bg-[#e6cda3]"
                      style={{ transformOrigin: rtl ? "right" : "left" }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: paused || reduce ? 0.4 : INTERVAL / 1000,
                        ease: "linear",
                      }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label={d.aria.prev}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#f4eee5] transition-all duration-500 hover:border-[#e6cda3] hover:bg-[#e6cda3] hover:text-[#17120e] md:h-11 md:w-11"
              >
                <ChevronLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? d.hero.play : d.hero.pause}
                aria-pressed={paused}
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#f4eee5] transition-all duration-500 hover:border-[#e6cda3] hover:bg-[#e6cda3] hover:text-[#17120e] sm:inline-flex md:h-11 md:w-11"
              >
                {paused ? (
                  <Play className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
                ) : (
                  <Pause className="h-4 w-4" strokeWidth={1.5} />
                )}
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label={d.aria.next}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#f4eee5] transition-all duration-500 hover:border-[#e6cda3] hover:bg-[#e6cda3] hover:text-[#17120e] md:h-11 md:w-11"
              >
                <ChevronRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
