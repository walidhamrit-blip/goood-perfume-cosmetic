import { motion } from "framer-motion";
import { useShop } from "@/store/shop";
import { products } from "@/data/catalog";
import {
  Button,
  EASE_LUX,
  Marquee,
  Ornament,
  ProductCard,
  Reveal,
  SectionHeading,
} from "@/components/ui";

/* ------------------------------------------------------------------ */
/*  Editorial marquee band                                             */
/* ------------------------------------------------------------------ */
export function MarqueeBand() {
  const { d } = useShop();
  return (
    <div className="relative overflow-hidden border-y border-[#e6cda3]/15 bg-[#0b0908] py-5 text-[#ecd8b3] md:py-6">
      <Marquee
        items={d.marquee}
        itemClassName="text-[clamp(0.95rem,1.9vw,1.5rem)] text-[#ecd8b3] rtl:not-italic"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  New arrivals                                                       */
/* ------------------------------------------------------------------ */
export function NewArrivals() {
  const { d } = useShop();
  const arrivals = products.filter((p) => p.arrival).slice(0, 4);

  return (
    <section id="nouveautes" className="relative bg-paper py-24 transition-colors duration-700 md:py-32 lg:py-36">
      <div className="shell">
        <SectionHeading
          eyebrow={d.arrivals.eyebrow}
          title={d.arrivals.title}
          accent={d.arrivals.titleAccent}
          sub={d.arrivals.sub}
        />

        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:mt-20 md:gap-x-8 lg:grid-cols-4 lg:gap-y-16">
          {arrivals.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <Reveal delay={0.1} className="mt-14 flex justify-center md:mt-16">
          <Button variant="outline-ink" href="#boutique" arrow>
            {d.arrivals.cta}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  The house — story & savoir-faire                                   */
/* ------------------------------------------------------------------ */
export function StorySection() {
  const { d, dir } = useShop();

  return (
    <section
      id="maison"
      className="relative overflow-hidden bg-elev/50 py-24 transition-colors duration-700 md:py-32 lg:py-40"
    >
      {/* soft decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 start-[-12%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(193,154,102,.22),transparent_65%)]"
      />

      <div className="shell relative grid gap-14 lg:grid-cols-[0.95fr_1fr] lg:gap-20">
        {/* ---------------- Sticky editorial column ---------------- */}
        <div>
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              align="start"
              eyebrow={d.story.eyebrow}
              title={d.story.title}
              accent={d.story.titleAccent}
              sub={d.story.sub}
            />

            <Reveal delay={0.15} y={36} className="mt-10">
              <div className="group relative overflow-hidden" data-cursor="hover">
                <div className="aspect-[4/3] w-full overflow-hidden lg:aspect-[5/4]">
                  <img
                    src="images/atelier.jpg"
                    alt={d.story.caption}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0807]/75 via-transparent to-transparent" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 border border-[#f3ead9]/20"
                />
                <p className="u-eyebrow absolute bottom-5 start-6 text-[0.52rem] text-[#f3ead9]/85">
                  {d.story.caption}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.25} className="mt-9">
              <Button variant="outline-gold" href="#contact" arrow>
                {d.story.cta}
              </Button>
            </Reveal>
          </div>
        </div>

        {/* ---------------- Steps ---------------- */}
        <ol className="relative flex flex-col">
          {d.story.steps.map((step, i) => (
            <li key={step.t} className="grid grid-cols-[auto_1fr] gap-x-5 md:gap-x-8">
              <div className="flex h-full flex-col items-center">
                <motion.span
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.8, ease: EASE_LUX }}
                  className="num-latn u-title flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-goldsoft/50 bg-surface text-[0.95rem] text-gold"
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
                {i < d.story.steps.length - 1 && (
                  <span className="relative mt-3 w-px flex-1 overflow-hidden bg-line">
                    <motion.span
                      className="absolute inset-x-0 top-0 block h-full bg-gold/70"
                      style={{ transformOrigin: "top" }}
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 1.2, ease: EASE_LUX, delay: 0.15 }}
                    />
                  </span>
                )}
              </div>

              <Reveal delay={0.05 + i * 0.05} y={26} className="pb-12 last:pb-0 lg:pb-16">
                <p dir="ltr" className="u-eyebrow num-latn text-[0.55rem] text-muted rtl:text-end">
                  {String(i + 1).padStart(2, "0")} / {String(d.story.steps.length).padStart(2, "0")}
                </p>
                <h3 className="u-title mt-2 text-[1.7rem] leading-tight text-ink md:text-[2.1rem]">
                  {step.t}
                </h3>
                <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-muted">{step.d}</p>
                <span className="mt-5 hidden items-center gap-3 text-goldsoft md:inline-flex" dir={dir}>
                  <Ornament className="h-3 w-14" />
                </span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}


