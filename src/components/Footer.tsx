import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { useShop } from "@/store/shop";
import { Button, EASE_LUX, Ornament, Reveal } from "@/components/ui";
import { LogoMark } from "@/components/Header";

type FooterKey =
  | "lHistory"
  | "lAteliers"
  | "lSourcing"
  | "lCareers"
  | "lNew"
  | "lBest"
  | "lRituals"
  | "lGift"
  | "lContact"
  | "lFaq"
  | "lShipping"
  | "lBoutique";

const FOOTER_COLS: { title: "colMaison" | "colBoutique" | "colAide"; links: { label: FooterKey; href: string }[] }[] = [
  {
    title: "colMaison",
    links: [
      { label: "lHistory", href: "#maison" },
      { label: "lAteliers", href: "#maison" },
      { label: "lSourcing", href: "#maison" },
      { label: "lCareers", href: "#contact" },
    ],
  },
  {
    title: "colBoutique",
    links: [
      { label: "lNew", href: "#nouveautes" },
      { label: "lBest", href: "#boutique" },
      { label: "lRituals", href: "#rituels" },
      { label: "lGift", href: "#boutique" },
    ],
  },
  {
    title: "colAide",
    links: [
      { label: "lContact", href: "#contact" },
      { label: "lFaq", href: "#contact" },
      { label: "lShipping", href: "#contact" },
      { label: "lBoutique", href: "#contact" },
    ],
  },
];

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14.5 8.5H17v-3h-2.5a4 4 0 0 0-4 4v2H8v3h2.5v6h3v-6H16l.5-3h-3v-2a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

function YoutubeGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="6" width="19" height="12" rx="4" />
      <path d="M10.5 9.6 15 12l-4.5 2.4V9.6Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

const SOCIALS = [
  { Icon: InstagramGlyph, label: "Instagram" },
  { Icon: FacebookGlyph, label: "Facebook" },
  { Icon: YoutubeGlyph, label: "YouTube" },
];

function Row({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#e6cda3]">
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.3} />
      </span>
      <div className="min-w-0">
        <p className="u-eyebrow text-[0.5rem] text-[#e6cda3]/80">{label}</p>
        <p className="mt-1.5 text-[0.9rem] leading-relaxed text-[#f3ead9]">{value}</p>
        {sub && <p className="num-latn mt-0.5 text-[0.82rem] text-[#e8dfd1]/55">{sub}</p>}
      </div>
    </div>
  );
}

export function Footer() {
  const { d, notify, lang } = useShop();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("ok");
    setEmail("");
    notify(d.toast.subscribed);
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#0b0908] text-[#f4eee5]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 start-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(214,178,124,.14),transparent_65%)]"
      />

      <div className="relative">
        {/* ---------------- Contact strip ---------------- */}
        <div className="border-b border-white/10">
          <div className="shell grid gap-9 py-12 md:grid-cols-3 md:gap-6 md:py-14">
            <Reveal y={22}>
              <Row
                icon={MapPin}
                label={d.footer.lBoutique}
                value="14 rue de Sévigné, 75004 Paris"
              />
            </Reveal>
            <Reveal y={22} delay={0.08}>
              <Row
                icon={Mail}
                label={d.footer.lContact}
                value="bonjour@elara-maison.fr"
                sub="+33 1 84 80 12 40"
              />
            </Reveal>
            <Reveal y={22} delay={0.16}>
              <Row icon={Clock} label={d.footer.colAide} value={d.footer.hours} />
            </Reveal>
          </div>
        </div>

        {/* ---------------- Newsletter ---------------- */}
        <div className="shell border-b border-white/10 py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
            <div>
              <Reveal y={18}>
                <p className="u-eyebrow flex items-center gap-3 text-[#e6cda3]">
                  <span className="inline-block h-px w-8 bg-current opacity-70" />
                  {d.meta.tagline}
                </p>
              </Reveal>
              <h2 className="u-title mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[0.98]">
                <Reveal y={26}>
                  <span className="block">{d.newsletter.title}</span>
                </Reveal>
              </h2>
              <Reveal y={20} delay={0.18}>
                <p className="mt-5 max-w-md text-[0.92rem] leading-relaxed text-[#e8dfd1]/65">
                  {d.newsletter.sub}
                </p>
              </Reveal>
            </div>

            <Reveal y={26} delay={0.1}>
              <form onSubmit={submit} noValidate className="w-full">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
                  <label className="flex-1">
                    <span className="sr-only">{d.newsletter.placeholder}</span>
                    <input
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status !== "idle") setStatus("idle");
                      }}
                      placeholder={d.newsletter.placeholder}
                      aria-invalid={status === "error"}
                      className="w-full border-b border-white/25 bg-transparent px-1 py-3.5 text-[0.95rem] text-[#f6f0e6] transition-colors duration-500 placeholder:text-[#e8dfd1]/35 focus:border-[#e6cda3] focus:outline-none"
                    />
                  </label>
                  <Button type="submit" variant="gold" arrow className="shrink-0">
                    {d.newsletter.cta}
                  </Button>
                </div>

                <div className="mt-4 min-h-[42px]">
                  <AnimatePresence mode="wait" initial={false}>
                    {status === "ok" && (
                      <motion.p
                        key="ok"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.45, ease: EASE_LUX }}
                        className="flex items-center gap-2 text-[0.85rem] text-[#e6cda3]"
                        role="status"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.4} />
                        {d.newsletter.success}
                      </motion.p>
                    )}
                    {status === "error" && (
                      <motion.p
                        key="error"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.45, ease: EASE_LUX }}
                        className="flex items-center gap-2 text-[0.85rem] text-[#e8a58f]"
                        role="alert"
                      >
                        <Info className="h-4 w-4 shrink-0" strokeWidth={1.4} />
                        {d.newsletter.error}
                      </motion.p>
                    )}
                    {status === "idle" && (
                      <motion.p
                        key="idle"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.45, ease: EASE_LUX }}
                        className="text-[0.78rem] leading-relaxed text-[#e8dfd1]/45"
                      >
                        {d.newsletter.note}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </Reveal>
          </div>
        </div>

        {/* ---------------- Columns ---------------- */}
        <div className="shell grid gap-12 py-16 md:py-20 lg:grid-cols-[1.4fr_2fr] lg:gap-20">
          <div>
            <a
              href="#accueil"
              className="group inline-flex items-center gap-3"
              aria-label={`${d.meta.brand} — ${d.nav.home}`}
            >
              <span className="text-[#e6cda3] transition-transform duration-700 group-hover:rotate-[18deg]">
                <LogoMark className="h-9 w-9" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="u-title logo-word text-[1.45rem]">{d.meta.brand}</span>
                <span className="u-eyebrow mt-1.5 text-[0.48rem] text-[#e8dfd1]/55">
                  {d.meta.tagline} · {d.meta.since}
                </span>
              </span>
            </a>

            <p className="mt-6 max-w-md text-[0.9rem] leading-relaxed text-[#e8dfd1]/60">
              {d.footer.about}
            </p>

            <div className="mt-8 flex items-center gap-3">
              {SOCIALS.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#contact"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#e8dfd1]/75 transition-all duration-500 hover:-translate-y-0.5 hover:border-[#e6cda3] hover:bg-[#e6cda3] hover:text-[#17120e]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <span className="u-eyebrow ms-2 text-[0.5rem] text-[#e8dfd1]/45">
                {d.footer.follow}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:gap-10">
            {FOOTER_COLS.map((col) => (
              <div key={col.title}>
                <p className="u-eyebrow flex items-center gap-2 text-[0.52rem] text-[#e6cda3]">
                  {d.footer[col.title]}
                  <span className="inline-block h-px w-6 bg-current opacity-60" />
                </p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="link-line text-[0.88rem] text-[#e8dfd1]/70 transition-colors duration-500 hover:text-[#f6f0e6]"
                      >
                        {d.footer[link.label]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ---------------- Legal row ---------------- */}
        <div className="border-t border-white/10">
          <div className="shell flex flex-col items-center justify-between gap-5 py-7 text-center md:flex-row md:text-start">
            <p className="num-latn order-2 text-[0.76rem] text-[#e8dfd1]/45 md:order-1">
              © {new Date().getFullYear()} {d.meta.brand} — {d.footer.rights}
            </p>

            <ul className="order-1 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:order-2">
              {d.footer.legal.map((item) => (
                <li key={item}>
                  <a
                    href="#contact"
                    className="link-line text-[0.76rem] text-[#e8dfd1]/55 transition-colors duration-500 hover:text-[#e6cda3]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            <div className="order-3 flex flex-wrap items-center justify-center gap-2">
              {["VISA", "MC", "AMEX", "PAYPAL"].map((pay) => (
                <span
                  key={pay}
                  className="num-latn inline-flex h-7 items-center rounded-[3px] border border-white/15 px-2.5 text-[0.58rem] tracking-[0.14em] text-[#e8dfd1]/60"
                >
                  {pay}
                </span>
              ))}
              <span className="u-eyebrow ms-1 text-[0.46rem] text-[#e8dfd1]/40">
                {d.footer.payment}
              </span>
            </div>
          </div>
        </div>

        {/* ---------------- Giant wordmark ---------------- */}
        <div className="relative overflow-hidden border-t border-white/10 pt-8">
          <div className="flex justify-center pb-2">
            <Ornament className="h-3 w-16 text-[#e6cda3]/60" />
          </div>
          <p
            aria-hidden="true"
            className="u-title pointer-events-none -mb-[1.2vw] select-none text-center text-[clamp(4.4rem,19vw,16rem)] leading-[0.82] text-white/[0.07] rtl:text-[clamp(3.4rem,15vw,12rem)]"
            lang={lang === "ar" ? "ar" : undefined}
          >
            {d.footer.wordmark}
          </p>
        </div>
      </div>
    </footer>
  );
}
