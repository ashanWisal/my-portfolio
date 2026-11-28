import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Calendar } from "lucide-react";
import { useRef } from "react";
import { clients, profile, projects } from "@/data/portfolio";
import { EASE, Magnetic, WordReveal } from "./motion";

const live = projects.filter((p) => p.status === "live").length;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);

  const primary = profile.bookingUrl
    ? { href: profile.bookingUrl, label: "Book a 15-min call", icon: <Calendar size={18} />, external: true }
    : { href: "#contact", label: "Start a project", icon: <ArrowRight size={18} />, external: false };

  return (
    <section ref={ref} id="top" className="noise relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden
        style={{ scale: glowScale }}
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent opacity-[0.08] blur-[120px]"
      />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.45fr_0.75fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-sm text-muted backdrop-blur"
          >
            <span className="ping" aria-hidden />
            {profile.availability}
          </motion.p>

          <h1 className="text-[clamp(2.4rem,5.4vw,4.6rem)] font-bold leading-[1.02]">
            <WordReveal text="I build SaaS platforms and stores that businesses run on." accent={["SaaS", "platforms"]} delay={0.15} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.75 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
          >
            I'm {profile.firstName}, a full-stack developer working in React, Next.js, NestJS and Medusa. I've shipped telehealth,
            e-commerce and operations products for clients in the{" "}
            <span className="text-fg">US, UK, UAE and Australia</span>, from Figma to production.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.9 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Magnetic>
              <a
                href={primary.href}
                {...(primary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 font-semibold text-accent-fg shadow-[0_10px_40px_-10px_var(--accent)] sm:w-auto"
              >
                {primary.label}
                <span className="transition-transform group-hover:translate-x-1">{primary.icon}</span>
              </a>
            </Magnetic>
            <a
              href="#work"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-line px-7 py-4 font-semibold transition-colors hover:bg-surface-2"
            >
              See my work
              <ArrowDown size={18} className="transition-transform group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-12 flex flex-wrap gap-x-10 gap-y-4 font-mono text-xs uppercase tracking-widest text-muted"
          >
            <div>
              <dt className="sr-only">Live products</dt>
              <dd><span className="text-fg">{live}</span> live products</dd>
            </div>
            <div>
              <dt className="sr-only">Based in</dt>
              <dd>Based in <span className="text-fg">{profile.location.split(",")[0]}</span></dd>
            </div>
            <div>
              <dt className="sr-only">Working hours</dt>
              <dd>Overlaps <span className="text-fg">UK &amp; US</span> hours</dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.35 }}
          className="relative mx-auto w-full max-w-[340px] lg:max-w-none"
        >
          <div aria-hidden className="absolute inset-8 rounded-[2rem] bg-accent opacity-25 blur-3xl" />
          <div className="group relative overflow-hidden rounded-[2rem] border border-line bg-surface">
            <img
              src="/images/profile.webp"
              alt="Portrait of Ashan Wisal"
              width={560}
              height={700}
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover grayscale contrast-[1.08] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
            />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
          </div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 1.2 }}
            className="absolute -bottom-5 -left-4 rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-xl backdrop-blur sm:-left-8"
          >
            <p className="font-mono text-[0.68rem] uppercase tracking-widest text-muted">Latest launch</p>
            <p className="font-display font-semibold">Sumero Health · US telehealth</p>
          </motion.div>
        </motion.div>
      </div>

      <div className="container-x relative mt-20">
        <p className="mb-5 text-center font-mono text-xs uppercase tracking-widest text-muted">
          Products built for
        </p>
        <div className="marquee" style={{ ["--marquee-duration" as string]: "32s" }}>
          <ul className="marquee-track gap-14 pr-14" aria-label="Clients">
            {[...clients, ...clients].map((c, i) => (
              <li
                key={i}
                aria-hidden={i >= clients.length}
                className="whitespace-nowrap font-display text-2xl font-semibold text-muted/70 transition-colors hover:text-fg"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
