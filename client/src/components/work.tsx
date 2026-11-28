import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { projectGroups, projects, type Project, type ProjectKind } from "@/data/portfolio";
import { EASE, item, Reveal } from "./motion";

const HASH_PREFIX = "#work/";

function StatusPill({ project }: { project: Project }) {
  return project.status === "live" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-accent">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Live
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-muted">
      Launching soon
    </span>
  );
}

function Win({ src, alt, eager }: { src: string; alt: string; eager?: boolean }) {
  return (
    <div className="win">
      <div className="win-bar" aria-hidden>
        <i /> <i /> <i />
      </div>
      <img
        src={src.replace(".webp", "-720.webp")}
        srcSet={`${src.replace(".webp", "-720.webp")} 720w, ${src} 1440w`}
        sizes="(min-width: 1024px) 760px, 90vw"
        alt={alt}
        width={1440}
        height={900}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="aspect-[16/10] w-full object-cover object-top"
      />
    </div>
  );
}

const altFor = (p: Project, src: string) => p.gallery.find((g) => g.src === src)?.alt ?? p.name;

/** First card spans the full row; if the rest can't pair up, the last one does too. */
function isWide(i: number, n: number) {
  return i === 0 || (i === n - 1 && (n - 1) % 2 === 1);
}

function ProjectCard({
  p,
  wide,
  eager,
  onOpen,
}: {
  p: Project;
  wide: boolean;
  eager: boolean;
  onOpen: (slug: string, el: HTMLElement) => void;
}) {
  const { c1, c2, site, dash, phone, outcome } = p.showcase;
  return (
    <button
      type="button"
      onClick={(e) => onOpen(p.slug, e.currentTarget)}
      aria-haspopup="dialog"
      aria-label={`${p.name}: read case study`}
      style={{ ["--c1" as string]: c1, ["--c2" as string]: c2 }}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface text-left transition-[transform,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-fg/20 focus-visible:-translate-y-1"
    >
      <div className={`stage w-full ${wide ? "stage-wide" : ""}`} aria-hidden>
        {dash ? (
          <>
            <div className="stage-back">
              <Win src={site} alt="" eager={eager} />
            </div>
            <div className="stage-front">
              <Win src={dash} alt="" eager={eager} />
            </div>
          </>
        ) : (
          <div className="stage-solo">
            <Win src={site} alt="" eager={eager} />
          </div>
        )}
        {phone && (
          <div className="stage-phone phone">
            <img src={phone} alt="" loading="lazy" className="aspect-[9/18] w-full rounded-2xl object-cover object-top" />
          </div>
        )}
      </div>
      <span className="sr-only">
        Screenshots: {altFor(p, site)}
        {dash ? `; ${altFor(p, dash)}` : ""}
      </span>

      <div className={`grid flex-1 gap-4 p-6 sm:p-7 ${wide ? "lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-x-10" : ""}`}>
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <StatusPill project={p} />
            <span className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">
              {p.category} · {p.region}
            </span>
          </div>
          <h3 className={`font-bold ${wide ? "text-3xl sm:text-[2.6rem]" : "text-3xl"}`}>{p.name}</h3>
          <p className="mt-2.5 font-medium">
            <span className="text-accent">{outcome[0]}</span>
            {outcome[1]}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
            {p.stack.slice(0, 4).map((s) => (
              <li key={s} className="rounded-full border border-line bg-surface-2 px-2.5 py-1 text-xs">
                {s}
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
            Read case study
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </button>
  );
}

type Tab = ProjectKind | "all";

export function Work() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("all");
  const returnFocus = useRef<HTMLElement | null>(null);

  // Keep dialog state in the URL hash so case studies are shareable and Back closes them.
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash;
      setOpenSlug(h.startsWith(HASH_PREFIX) ? h.slice(HASH_PREFIX.length) : null);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const open = (slug: string, el: HTMLElement) => {
    returnFocus.current = el;
    window.location.hash = `${HASH_PREFIX}${slug}`;
  };

  const close = useCallback(() => {
    history.replaceState(null, "", window.location.pathname + window.location.search);
    setOpenSlug(null);
    requestAnimationFrame(() => returnFocus.current?.focus());
  }, []);

  const project = projects.find((p) => p.slug === openSlug) ?? null;
  const group = projectGroups.find((g) => g.kind === tab)!;
  const list = tab === "all" ? projects : projects.filter((p) => p.kind === tab);

  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4">Selected work</p>
            <h2 className="max-w-2xl text-4xl font-bold sm:text-5xl">Products in production, not just demos.</h2>
          </div>
          <p className="max-w-sm text-muted">
            Each project shows the live product and the dashboard behind it. Open one for the full case study.
          </p>
        </Reveal>

        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="tablist" aria-label="Filter projects" className="inline-flex w-full rounded-full border border-line bg-surface p-1 sm:w-auto">
            {projectGroups.map((g) => {
              const active = g.kind === tab;
              const count = g.kind === "all" ? projects.length : projects.filter((p) => p.kind === g.kind).length;
              return (
                <button
                  key={g.kind}
                  type="button"
                  role="tab"
                  id={`tab-${g.kind}`}
                  aria-selected={active}
                  aria-controls="work-panel"
                  onClick={() => setTab(g.kind)}
                  className={`relative flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:flex-none sm:px-5 ${
                    active ? "text-accent-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-tab"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative whitespace-nowrap">
                    {g.label} <span className="font-mono text-xs opacity-70">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={group.kind}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="text-sm text-muted"
            >
              {group.blurb}
            </motion.p>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={tab}
            id="work-panel"
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            className="grid gap-5 lg:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {list.map((p, i) => {
              const wide = isWide(i, list.length);
              return (
                <motion.li key={p.slug} variants={item} className={wide ? "lg:col-span-2" : ""}>
                  <ProjectCard p={p} wide={wide} eager={i === 0} onOpen={open} />
                </motion.li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </div>

      <AnimatePresence>{project && <CaseStudy project={project} onClose={close} />}</AnimatePresence>
    </section>
  );
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const [shot, setShot] = useState(0);
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  // Same dialog stays mounted across prev/next; reset gallery and scroll per project.
  useEffect(() => {
    setShot(0);
    panel.current?.scrollTo({ top: 0 });
  }, [project.slug]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const go = (p: Project) => {
    window.location.hash = `${HASH_PREFIX}${p.slug}`;
  };

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl border border-line bg-bg shadow-2xl outline-none sm:rounded-3xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-bg/85 px-5 py-3 backdrop-blur sm:px-8">
          <span className="truncate font-mono text-xs uppercase tracking-widest text-muted">
            Case study · {String(idx + 1).padStart(2, "0")}/{String(projects.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line hover:bg-surface-2"
          >
            <X size={17} />
          </button>
        </div>

        <div className="px-5 pb-8 pt-6 sm:px-8 sm:pt-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <StatusPill project={project} />
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  {project.category} · {project.region} · {project.year}
                </span>
              </div>
              <h2 id="case-title" className="text-4xl font-bold sm:text-5xl">
                {project.name}
              </h2>
              <p className="mt-3 max-w-2xl text-muted">{project.summary}</p>
            </div>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-fg md:self-auto"
              >
                Visit live site <ArrowUpRight size={16} />
              </a>
            )}
          </div>

          <div className="mt-8">
            <div className="browser">
              <div className="browser-bar" aria-hidden>
                <i /> <i /> <i />
              </div>
              <AnimatePresence mode="wait">
                <motion.img
                  key={project.gallery[shot]?.src}
                  src={project.gallery[shot]?.src}
                  alt={project.gallery[shot]?.alt}
                  width={1440}
                  height={900}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`w-full bg-surface-2 ${
                    project.gallery[shot]?.src.includes("mobile")
                      ? "mx-auto max-h-[70vh] object-contain"
                      : "aspect-[16/10] object-cover object-top"
                  }`}
                />
              </AnimatePresence>
            </div>
            {project.gallery.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Screenshots">
                {project.gallery.map((g, i) => (
                  <button
                    key={g.src}
                    type="button"
                    role="tab"
                    aria-selected={i === shot}
                    aria-label={g.alt}
                    onClick={() => setShot(i)}
                    className={`shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                      i === shot ? "border-accent" : "border-line opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={g.src.replace(".webp", "-720.webp")}
                      alt=""
                      width={120}
                      height={75}
                      loading="lazy"
                      className="h-[60px] w-[96px] object-cover object-top sm:h-[75px] sm:w-[120px]"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h3 className="eyebrow mb-3">The challenge</h3>
              <p className="leading-relaxed text-muted">{project.challenge}</p>

              <h3 className="eyebrow mb-3 mt-8">Outcomes</h3>
              <ul className="space-y-2.5">
                {project.outcomes.map((o) => (
                  <li key={o} className="flex gap-2.5">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow mb-3">What I built</h3>
              <ul className="space-y-4">
                {project.built.map((b, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="mt-0.5 font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <span className="leading-relaxed text-muted">{b}</span>
                  </li>
                ))}
              </ul>
              <h3 className="eyebrow mb-3 mt-8">Stack</h3>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-between gap-3 border-t border-line pt-6">
            <button
              type="button"
              onClick={() => go(prev)}
              className="group inline-flex items-center gap-2 text-sm text-muted hover:text-fg"
            >
              <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
              <span className="hidden sm:inline">{prev.name}</span>
              <span className="sm:hidden">Previous</span>
            </button>
            <button
              type="button"
              onClick={() => go(next)}
              className="group inline-flex items-center gap-2 text-sm text-muted hover:text-fg"
            >
              <span className="hidden sm:inline">{next.name}</span>
              <span className="sm:hidden">Next</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
