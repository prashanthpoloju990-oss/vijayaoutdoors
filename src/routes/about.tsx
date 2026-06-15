import { createFileRoute, Link } from "@tanstack/react-router";
import { partners, news } from "@/lib/site-data";
import {
  ArrowRight,
  Rocket,
  Users,
  Lightbulb,
  Globe,
  Building2,
  GraduationCap,
  TrendingUp,
  Award,
  CheckCircle2,
} from "lucide-react";
import studentsPic from "@/assets/students_pic.jpeg";
import campusPic from "@/assets/campus.jpg";
import deanPic from "@/assets/dean_pic.jpeg";
import vskPic from "@/assets/vsk_reddy.jpeg";
import dig1Pic from "@/assets/dignatory_1_pic.jpeg";
import { Meteors } from "@/components/ui/meteors";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About MR.HUB — Malla Reddy University" },
      {
        name: "description",
        content:
          "MR.HUB is the premier innovation and entrepreneurship ecosystem at Malla Reddy University, connecting 50,000+ students, startups, investors and industry partners.",
      },
      { property: "og:title", content: "About MR.HUB" },
      {
        property: "og:description",
        content:
          "A future-ready ecosystem for innovation, entrepreneurship, and industry collaboration.",
      },
    ],
  }),
  component: AboutPage,
});

const pillars = [
  {
    icon: Rocket,
    title: "Startup Incubation",
    body: "End-to-end support from idea validation to market launch — labs, mentors, investor intros and campus office space.",
  },
  {
    icon: Users,
    title: "Mentor Network",
    body: "120+ operators, angels and executives who give their time to MR.HUB founders. Unlimited 1:1 access for cohort members.",
  },
  {
    icon: Globe,
    title: "Investor Connect",
    body: "Direct pipeline to VCs, angels and family offices. We've facilitated ₹84M+ in early-stage funding across India.",
  },
  {
    icon: Building2,
    title: "Corporate Partnerships",
    body: "Enterprise pilots, strategic alliances and co-innovation with 25+ corporate partners across BFSI, health and logistics.",
  },
  {
    icon: Lightbulb,
    title: "AI & Deep-Tech",
    body: "Research-grade labs, compute grants and IP support for founders building in AI, robotics, climate and semiconductors.",
  },
  {
    icon: GraduationCap,
    title: "Academia Bridge",
    body: "Fusing cutting-edge research with market execution. PhD-to-product tracks and faculty startup co-founding support.",
  },
];

const journey = [
  { year: "2018", label: "MR.HUB founded", body: "Launched as the innovation cell of Malla Reddy University with 3 founding startups." },
  { year: "2020", label: "First Demo Day", body: "12 startups pitched to 40+ investors. 4 closed pre-seed rounds within 90 days." },
  { year: "2022", label: "DPIIT Recognition", body: "Received DPIIT Startup India recognition, unlocking tax benefits and government grants for portfolio companies." },
  { year: "2024", label: "Scale program launch", body: "Introduced the Scale cohort for seed-stage teams targeting international markets." },
  { year: "2026", label: "India's Startup Mega Expo", body: "Hosting 3,000+ founders, investors and corporate leaders on campus for India's largest university-led startup event." },
];

const leadership = [
  { name: "Sri. Vishnu Vardhan Reddy", role: "Chancellor, Malla Reddy University", img: vskPic },
  { name: "Prof. M. Malla Reddy", role: "Founder & Chairman", img: dig1Pic },
  { name: "Dr. S. Rama Devi", role: "Dean of Innovation & Entrepreneurship", img: deanPic },
];

function AboutPage() {
  return (
    <>
      {/* ── Scroll Expansion Hero ──────────────────────────── */}
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc={studentsPic}
        bgImageSrc={campusPic}
        title="MR.HUB Innovation"
        date="Est. 2018"
        scrollToExpand="Scroll to explore"
        textBlend
      >
        {/* content shown after full expand */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs uppercase tracking-widest text-brand font-bold mb-3">About MR.HUB</p>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight mb-4">
            India's boldest university-led startup ecosystem.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Connecting 50,000+ students, 120+ mentors, global investors and India's fastest-growing startups.
          </p>
        </div>
      </ScrollExpandMedia>
      {/* ── Hero (numbers) ───────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* gradient glow */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-brand/8 blur-[140px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] rounded-full bg-accent/5 blur-[120px]" />
        </div>
        {/* ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-60 -right-40 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.65 0.21 30 / 0.1) 0%, transparent 65%)",
          }}
        />
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brand font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Malla Reddy University · Hyderabad
            </span>
            <h1 className="mt-4 font-display text-5xl lg:text-6xl tracking-tight leading-[1.05]">
              India's boldest
              <br />
              university-led
              <br />
              <span className="text-brand">startup ecosystem.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-lg">
              MR.HUB is the innovation and entrepreneurship engine of Malla
              Reddy University — connecting 50,000+ students, 120+ mentors,
              global investors and India's fastest-growing startups in one
              living ecosystem.
            </p>
            <p
              className="mt-3 text-xl"
              style={{ fontFamily: "var(--font-signature)", color: "oklch(0.65 0.21 30 / 0.85)" }}
            >
              Because every great company starts as someone's bold idea.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-7 py-3 text-sm font-bold hover:bg-brand transition-all duration-300"
              >
                Our programs <ArrowRight size={14} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3 text-sm hover:bg-secondary transition-colors"
              >
                Get in touch
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 smooth-zoom rounded-2xl overflow-hidden border border-border shadow-elev">
            <img
              src={studentsPic}
              alt="Malla Reddy University students"
              className="w-full h-auto object-cover"
              width={900}
              height={600}
            />
          </div>
        </div>
      </section>

      {/* ── Numbers ──────────────────────────────────────────── */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { n: "50,000+", l: "Innovation-focused students" },
            { n: "120+", l: "Active mentors & advisors" },
            { n: "25+", l: "Startup cohorts supported" },
            { n: "₹84M+", l: "Capital facilitated" },
          ].map(({ n, l }) => (
            <div
              key={l}
              className="reveal group text-center border border-border rounded-xl p-6 bg-card hover:border-foreground/20 transition-all"
            >
              <p
                className="text-4xl lg:text-5xl"
                style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "oklch(0.14 0.01 260)" }}
              >
                {n}
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-snug">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Mission, Vision, Objectives ───────────────────────── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            {/* left copy */}
            <div>
              <p className="text-xs uppercase tracking-widest text-brand font-medium mb-3">
                Our purpose
              </p>
              <h2 className="font-display text-4xl lg:text-5xl tracking-tight mb-6">
                Built to turn
                <br />
                <span style={{ fontFamily: "var(--font-signature)", fontWeight: 700, fontSize: "1.15em", letterSpacing: 0 }}>
                  students into founders.
                </span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                MR.HUB operates at the intersection of academia, industry and
                capital — creating a flywheel where great research becomes
                product, product becomes company, and company creates
                opportunity for the next generation.
              </p>
              <ul className="space-y-3">
                {[
                  "DPIIT-recognized startup incubation center",
                  "₹84M+ in early-stage capital facilitated",
                  "25+ active startup cohorts since 2018",
                  "Direct pipeline to 40+ investors and VCs",
                  "AI, deep-tech and climate-tech focus areas",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 size={15} className="mt-0.5 text-foreground/50 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* right cards */}
            <div className="grid gap-5">
              {[
                {
                  icon: Lightbulb,
                  title: "Vision",
                  body: "Build a powerful ecosystem that promotes innovation, supports startup growth, encourages AI and future technologies, and strengthens industry-academia collaboration.",
                },
                {
                  icon: TrendingUp,
                  title: "Mission",
                  body: "Unite startups, corporates, investors, mentors and academic institutions to enable collaboration, technology adoption and long-term entrepreneurial growth.",
                },
                {
                  icon: Award,
                  title: "Objectives",
                  body: "Accelerate startups, connect them to mentors and investors, enable strategic networking and expand market and business opportunities globally.",
                },
              ].map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="reveal flex gap-5 rounded-xl border border-border bg-card p-6"
                >
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-brand/10 grid place-items-center">
                    <Icon size={18} className="text-brand" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg">{title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Ecosystem pillars — Greek Column design ───────────── */}
      <section className="py-20 lg:py-28 bg-[oklch(0.98_0.002_60)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-3">What we do</p>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight mb-16 max-w-2xl">
            Six pillars of the<br />MR.HUB ecosystem.
          </h2>

          {/* Column row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0 border border-border rounded-2xl overflow-hidden">
            {pillars.map(({ icon: Icon, title, body }, i) => (
              <article
                key={title}
                className="group relative flex flex-col items-center text-center border-r border-border last:border-r-0 bg-[oklch(0.99_0.001_60)] hover:bg-white transition-all duration-500 cursor-default"
              >
                {/* Capital (top decoration) */}
                <div className="w-full border-b-2 border-border" style={{ height: 14, background: "linear-gradient(to bottom, oklch(0.88 0.004 60), oklch(0.95 0.002 60))" }} />

                {/* Fluted shaft */}
                <div className="relative w-full flex flex-col items-center px-4 py-6 flex-1"
                  style={{
                    backgroundImage: "repeating-linear-gradient(90deg, oklch(0.93 0.003 60) 0px, oklch(0.93 0.003 60) 1px, transparent 1px, transparent 14px)",
                  }}
                >
                  {/* Engraved number */}
                  <span
                    className="text-6xl lg:text-7xl font-bold leading-none select-none"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 900,
                      color: "transparent",
                      WebkitTextStroke: "1px oklch(0.78 0.004 60)",
                      textShadow: "1px 2px 0 oklch(0.92 0.003 60), -1px -1px 0 oklch(1 0 0 / 0.6)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Icon */}
                  <div className="mt-4 h-10 w-10 rounded-full border border-border bg-white grid place-items-center shadow-sm group-hover:border-foreground/30 transition-colors">
                    <Icon size={18} className="text-foreground/60" />
                  </div>

                  {/* Title */}
                  <h3
                    className="mt-4 text-sm font-bold leading-tight tracking-tight"
                    style={{ fontFamily: "var(--font-display)", color: "oklch(0.2 0.01 260)" }}
                  >
                    {title}
                  </h3>

                  {/* Body — shown on hover */}
                  <p className="mt-3 text-xs text-muted-foreground leading-relaxed opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-40 transition-all duration-500 ease-in-out">
                    {body}
                  </p>
                </div>

                {/* Base (bottom decoration) */}
                <div className="w-full border-t-2 border-border" style={{ height: 20, background: "linear-gradient(to top, oklch(0.85 0.005 60), oklch(0.96 0.002 60))" }} />
                <div className="w-full" style={{ height: 8, background: "oklch(0.82 0.006 60)" }} />
              </article>
            ))}
          </div>

          {/* Stylobate base line */}
          <div className="h-3 rounded-b-xl mx-2" style={{ background: "linear-gradient(to bottom, oklch(0.80 0.006 60), oklch(0.88 0.004 60))" }} />
          <div className="h-2 rounded-b-xl mx-6" style={{ background: "oklch(0.75 0.007 60)" }} />
        </div>
      </section>

      {/* ── Journey / Timeline ───────────────────────────────── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs uppercase tracking-widest text-brand font-medium mb-3">
            Our story
          </p>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight mb-12">
            Built over years,
            <br />
            not overnight.
          </h2>
          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-[90px] top-0 bottom-0 w-px bg-border hidden sm:block" />
            <div className="space-y-8">
              {journey.map(({ year, label, body }, i) => (
                <div
                  key={year}
                  className={`reveal reveal-delay-${Math.min(i + 1, 4)} flex gap-8 items-start`}
                >
                  <div className="shrink-0 w-[90px] text-right">
                    <span className="font-display text-2xl text-foreground/70">{year}</span>
                  </div>
                  {/* dot */}
                  <div className="relative shrink-0 hidden sm:flex items-center justify-center">
                    <div className="h-3 w-3 rounded-full border-2 border-foreground/40 bg-background mt-1.5" />
                  </div>
                  <div className="rounded-xl border border-border bg-card p-5 flex-1">
                    <h3 className="font-display text-lg italic">{label}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Campus & How it works ────────────────────────────── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-start">
          <div className="smooth-zoom rounded-2xl overflow-hidden border border-border shadow-elev">
            <img
              src={campusPic}
              alt="MR.HUB campus"
              className="w-full h-auto object-cover"
              width={1280}
              height={900}
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-brand font-medium mb-3">
              How we work
            </p>
            <h2 className="font-display text-4xl lg:text-5xl tracking-tight mb-6">
              From idea to funded company.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              MR.HUB operates through corporate partnerships, startup showcases,
              pitch sessions, mentorship programs and innovation workshops. We
              drive knowledge exchange, investment readiness and strategic
              business collaboration.
            </p>
            <div className="space-y-4">
              {[
                { step: "01", label: "Validate", desc: "Apply, pitch your idea and get accepted into a cohort." },
                { step: "02", label: "Build", desc: "Access mentors, labs, co-working space and workshops." },
                { step: "03", label: "Connect", desc: "Present to investors and corporate partners at demo day." },
                { step: "04", label: "Scale", desc: "Close your round and grow with our alumni network." },
              ].map(({ step, label, desc }) => (
                <div key={step} className="flex gap-5 items-start">
                  <span className="shrink-0 h-9 w-9 rounded-full border border-border bg-card grid place-items-center text-xs font-mono text-muted-foreground">
                    {step}
                  </span>
                  <div>
                    <p className="font-display text-lg">{label}</p>
                    <p className="text-sm text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Leadership ───────────────────────────────────────── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs uppercase tracking-widest text-brand font-medium mb-3">
            Leadership
          </p>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight mb-12">
            The people behind
            <br />
            MR.HUB.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadership.map(({ name, role, img }) => (
              <div
                key={name}
                className="reveal group rounded-xl overflow-hidden border border-border bg-card hover:border-brand/40 transition-all duration-300"
              >
                <div className="smooth-zoom aspect-[4/3] overflow-hidden">
                  <img
                    src={img}
                    alt={name}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3
                    className="text-xl"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
                  >{name}</h3>
                  <p
                    className="text-sm mt-1"
                    style={{ fontFamily: "var(--font-quote)", fontStyle: "italic", color: "oklch(0.5 0.01 260)" }}
                  >{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capital partners — Logo Carousel ─────────────────── */}
      <section className="py-20 lg:py-24 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 mb-12">
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-3">Capital partners</p>
          <h2 className="font-display text-3xl lg:text-4xl tracking-tight">
            The investors backing<br />our founders.
          </h2>
        </div>

        {/* Infinite carousel */}
        <div className="relative">
          {/* fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-32 z-10" style={{ background: "linear-gradient(to right, var(--color-background), transparent)" }} />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-32 z-10" style={{ background: "linear-gradient(to left, var(--color-background), transparent)" }} />

          <div
            className="flex gap-6 w-max"
            style={{ animation: "partnerScroll 28s linear infinite" }}
          >
            {[...partners, ...partners].map((name, i) => (
              <div
                key={i}
                className="flex-shrink-0 h-20 w-20 rounded-full border border-border bg-card shadow-soft flex items-center justify-center hover:border-foreground/30 hover:shadow-elev transition-all duration-300 cursor-default"
                title={name}
              >
                <span
                  className="text-[10px] font-bold text-center leading-tight px-2 text-foreground/70"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {name.split(" ").slice(0, 2).join("\n")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Press ────────────────────────────────────────────── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs uppercase tracking-widest text-brand font-medium mb-3">
            In the press
          </p>
          <h2 className="font-display text-3xl lg:text-4xl tracking-tight mb-10">
            What they're saying.
          </h2>
          <ul className="divide-y divide-border border-y border-border">
            {news.map((n) => (
              <li
                key={n.title}
                className="group py-6 grid grid-cols-12 gap-4 items-center hover:bg-secondary/40 px-3 -mx-3 rounded-lg transition-colors cursor-pointer"
              >
                <p className="col-span-12 sm:col-span-2 text-xs uppercase tracking-widest text-muted-foreground font-medium">
                  {n.source}
                </p>
                <p className="col-span-12 sm:col-span-8 font-display text-lg group-hover:text-brand transition-colors">
                  {n.title}
                </p>
                <p className="col-span-12 sm:col-span-2 text-sm text-muted-foreground sm:text-right">
                  {n.date}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="relative overflow-hidden rounded-2xl bg-ink text-background p-10 lg:p-16">
            {/* Meteors */}
            <Meteors number={18} />
            {/* glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse, oklch(0.65 0.21 30 / 0.3) 0%, transparent 70%)",
              }}
            />
            <div className="relative grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-xs uppercase tracking-widest text-brand font-medium mb-3">
                  Get in touch
                </p>
                <h3 className="font-display text-4xl lg:text-5xl leading-tight">
                  Ready to build the future?
                </h3>
                <p
                  className="mt-3 text-xl"
                  style={{ fontFamily: "var(--font-signature)", color: "oklch(0.65 0.21 30 / 0.8)" }}
                >
                  Every great company starts with a bold idea.
                </p>
                <p className="mt-4 text-background/70 max-w-md leading-relaxed text-sm">
                  Whether you're a founder, mentor, investor or corporate partner — the door at MR.HUB is open.
                </p>
              </div>
              <div className="space-y-4 text-sm text-background/80">
                <p><span className="text-background font-medium">Address: </span>Malla Reddy University, Hyderabad, Telangana 500043</p>
                <p><span className="text-background font-medium">Email: </span>info@mallareddyuniversity.ac.in</p>
                <p><span className="text-background font-medium">Phone: </span>+91 93481 61222</p>
                <div className="flex flex-wrap gap-3 mt-6">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-brand text-brand-foreground px-7 py-3 text-sm font-bold hover:brightness-110 transition-all"
                  >
                    Contact Us <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/pitch"
                    className="inline-flex items-center gap-2 rounded-full border border-background/30 px-7 py-3 text-sm hover:bg-background/10 transition-colors"
                  >
                    Pitch your idea
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}