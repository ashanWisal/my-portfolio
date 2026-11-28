import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Layers,
  LayoutDashboard,
  Linkedin,
  Mail,
  PenTool,
  Plus,
  Send,
  ShoppingCart,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import { experience, faqs, process, profile, services, skillGroups, stats } from "@/data/portfolio";
import { Counter, EASE, Magnetic, Reveal, SpotlightCard } from "./motion";

function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="text-4xl font-bold sm:text-5xl">{title}</h2>
      {body ? <p className="mt-5 text-lg text-muted">{body}</p> : null}
    </Reveal>
  );
}

/* ---------------- Services ---------------- */
const serviceIcons = { layout: LayoutDashboard, cart: ShoppingCart, layers: Layers, pen: PenTool } as const;

export function Services() {
  return (
    <section id="services" className="border-t border-line py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Services"
          title="What I can build for you"
          body="I work best with startups and growing businesses that need a dependable developer who can own a product from database to UI."
        />
        <Reveal className="grid gap-5 sm:grid-cols-2">
          {services.map((s) => {
            const Icon = serviceIcons[s.icon as keyof typeof serviceIcons];
            return (
              <SpotlightCard key={s.title} className="h-full rounded-3xl">
                <div className="relative z-[2] flex h-full flex-col rounded-3xl border border-line bg-surface p-7 sm:p-8">
                  <span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent">
                    <Icon size={22} />
                  </span>
                  <h3 className="text-2xl font-bold">{s.title}</h3>
                  <p className="mt-3 text-muted">{s.body}</p>
                  <ul className="mt-6 space-y-2 border-t border-line pt-6">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-sm">
                        <Check size={16} className="text-accent" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Stats ---------------- */
export function Stats() {
  return (
    <section aria-label="In numbers" className="border-y border-line bg-surface/50">
      <Reveal className="container-x grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="px-2 py-10 text-center md:py-14">
            <p className="font-display text-5xl font-bold sm:text-6xl">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">{s.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

/* ---------------- Process ---------------- */
export function Process() {
  return (
    <section id="process" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="How we'll work"
          title="A simple process with no surprises"
          body="You always know what's being built, what it costs and when you'll see it."
        />
        <Reveal as="ol" className="grid gap-5 md:grid-cols-4">
          {process.map((p, i) => (
            <div key={p.title} className="relative h-full rounded-3xl border border-line bg-surface p-7">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-xl font-bold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Experience + skills ---------------- */
export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="border-t border-line py-24 sm:py-32">
      <div className="container-x grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeading eyebrow="Experience" title="Where I've been building" />
          <ol ref={ref} className="relative space-y-10 pl-8">
            <span aria-hidden className="absolute left-[5px] top-2 bottom-2 w-[2px] bg-line" />
            <motion.span
              aria-hidden
              style={{ scaleY }}
              className="absolute left-[5px] top-2 bottom-2 w-[2px] origin-top bg-accent"
            />
            {experience.map((e) => (
              <motion.li
                key={e.company}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="relative"
              >
                <span aria-hidden className="absolute -left-8 top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-2xl font-bold">{e.company}</h3>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">{e.period}</span>
                </div>
                <p className="mt-1 font-medium text-accent">
                  {e.role} <span className="text-muted">· {e.type}</span>
                </p>
                {e.location && <p className="mt-1 text-sm text-muted">{e.location}</p>}
                <p className="mt-4 leading-relaxed text-muted">{e.body}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {e.stack.map((s) => (
                    <li key={s} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-xs text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ol>
        </div>

        <div>
          <SectionHeading eyebrow="Toolkit" title="Tools I ship with" />
          <Reveal className="space-y-7">
            {skillGroups.map((g) => (
              <div
                key={g.label}
                className={g.highlight ? "rounded-2xl border border-accent/30 bg-accent-soft p-5" : ""}
              >
                <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">
                  {g.highlight ? <span className="text-accent">{g.label}</span> : g.label}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
export function About() {
  return (
    <section id="about" className="border-t border-line py-24 sm:py-32">
      <div className="container-x grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center">
        <Reveal>
          <p className="eyebrow mb-4">About</p>
          <h2 className="text-4xl font-bold sm:text-5xl">A developer who thinks like a product owner.</h2>
        </Reveal>
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I'm {profile.firstName}, a full-stack developer based in {profile.location}. I started in front-end work and
            grew into owning whole products: the API, the database, the payments, the deploy, and the interface people
            actually use.
          </p>
          <p>
            I care about the details clients notice: fast pages, clear flows and code the next developer can understand.
            I also keep you updated without you having to ask.
          </p>
          <p className="text-fg">
            Working hours overlap with UK afternoons and US East Coast mornings, so we'll have live time together every
            day.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-t border-line py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="FAQ" title="Questions clients usually ask" />
        <Reveal className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-semibold sm:text-xl"
                  >
                    {f.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line"
                    >
                      <Plus size={16} />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
const budgets = ["Under $1k", "$1k – $3k", "$3k – $8k", "$8k+", "Not sure yet"];
const types = ["SaaS / dashboard", "E-commerce store", "Website", "Existing project help", "Something else"];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);
  const web3formsKey = profile.web3formsKey;
  const hasBackend = Boolean(web3formsKey);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Hidden honeypot: real visitors never tick it, spam bots usually do.
    if (data.get("botcheck")) return;

    if (web3formsKey) {
      setStatus("sending");
      const firstName = String(data.get("name") ?? "").trim().split(/\s+/)[0];
      const toastId = toast.loading("Sending your message…");
      const fail = () =>
        toast.update(toastId, {
          render: (
            <div>
              <p className="font-semibold">Message not sent</p>
              <p className="mt-0.5 text-sm text-muted">
                Something went wrong. Please email me at{" "}
                <a href={`mailto:${profile.email}`} className="text-accent underline">
                  {profile.email}
                </a>
                .
              </p>
            </div>
          ),
          type: "error",
          isLoading: false,
          autoClose: 8000,
          closeButton: true,
        });
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3formsKey,
            subject: `New project enquiry from ${data.get("name")}`,
            from_name: "Portfolio contact form",
            replyto: data.get("email"),
            name: data.get("name"),
            email: data.get("email"),
            "Project type": data.get("type"),
            Budget: data.get("budget"),
            message: data.get("message"),
          }),
        });
        const json = (await res.json().catch(() => ({}))) as { success?: boolean };
        const ok = res.ok && json.success !== false;
        setStatus(ok ? "sent" : "error");
        if (ok) {
          form.reset();
          toast.update(toastId, {
            render: (
              <div>
                <p className="font-semibold">{firstName ? `Thanks, ${firstName}! Message sent.` : "Message sent!"}</p>
                <p className="mt-0.5 text-sm text-muted">I'll get back to you within one working day.</p>
              </div>
            ),
            type: "success",
            isLoading: false,
            autoClose: 6000,
            closeButton: true,
          });
        } else {
          fail();
        }
      } catch {
        setStatus("error");
        fail();
      }
      return;
    }

    // No form backend configured: open the visitor's email app with everything filled in.
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Project type: ${data.get("type")}`,
      `Budget: ${data.get("budget")}`,
      "",
      `${data.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Project enquiry from ${data.get("name")}`,
    )}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="noise relative overflow-hidden border-t border-line py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent opacity-[0.07] blur-[120px]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="eyebrow mb-4">Contact</p>
          <h2 className="text-5xl font-bold sm:text-6xl">Have a project in mind?</h2>
          <p className="mt-6 max-w-md text-lg text-muted">
            Tell me what you're building. I reply within one working day with honest next steps, even if that means
            pointing you somewhere else.
          </p>

          <div className="mt-10 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2.5 font-display text-xl font-semibold transition-colors hover:text-accent sm:text-2xl"
              >
                <Mail size={22} className="text-accent" /> {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-muted hover:text-fg"
                aria-live="polite"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? "Copied" : "Copy"}
              </button>
            </div>
            {profile.bookingUrl && (
              <a
                href={profile.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent underline-offset-4 hover:underline"
              >
                Or book a 15-minute call <ArrowUpRight size={16} />
              </a>
            )}
          </div>

          <div className="mt-10 flex gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-12 w-12 place-items-center rounded-full border border-line transition-all hover:-translate-y-1 hover:border-accent hover:text-accent"
            >
              <Github size={20} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-12 w-12 place-items-center rounded-full border border-line transition-all hover:-translate-y-1 hover:border-accent hover:text-accent"
            >
              <Linkedin size={20} />
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center rounded-full border border-line px-5 text-sm font-medium hover:border-accent hover:text-accent"
              >
                Download CV
              </a>
            )}
          </div>
        </Reveal>

        <Reveal>
          <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-surface p-6 sm:p-8" aria-describedby="form-status">
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Name</span>
                <input required name="name" autoComplete="name" className="input" placeholder="Jane Smith" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Email</span>
                <input required type="email" name="email" autoComplete="email" className="input" placeholder="jane@company.com" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Project type</span>
                <select name="type" className="input" defaultValue={types[0]}>
                  {types.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Budget</span>
                <select name="budget" className="input" defaultValue={budgets[4]}>
                  {budgets.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-medium">About the project</span>
                <textarea
                  required
                  name="message"
                  rows={5}
                  className="input resize-y"
                  placeholder="What are you building, who is it for, and when do you need it?"
                />
              </label>
            </div>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p id="form-status" aria-live="polite" className="text-sm text-muted">
                {status === "sent" && (hasBackend ? "Thanks! Your message is on its way. I'll reply within a day." : "Your email app should open with the message ready to send.")}
                {status === "error" && "Something went wrong. Please email me directly."}
              </p>
              <Magnetic strength={0.2}>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-7 py-3.5 font-semibold text-accent-fg disabled:opacity-60 sm:w-auto"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                  <Send size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </Magnetic>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function useLocalTime(timeZone: string) {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const t = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);
  return time;
}

export function Footer() {
  const time = useLocalTime(profile.timeZone);
  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Framer Motion.
        </p>
        <p className="font-mono text-xs uppercase tracking-widest">
          Lahore · <span className="text-fg">{time}</span> local time
        </p>
        <a href="#top" className="hover:text-fg">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
