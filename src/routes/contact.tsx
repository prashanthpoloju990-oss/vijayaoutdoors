import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Meteors } from "@/components/ui/meteors";
import studentFoundersLab from "../assets/student_founders_lab.png";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — MR.HUB" },
      { name: "description", content: "Get in touch with Malla Reddy University Innovation Hub." },
    ],
  }),
  component: ContactPage,
});

const stats = [
  { n: "240+", l: "Startups Supported" },
  { n: "120+", l: "Expert Mentors" },
  { n: "₹84M+", l: "Capital Facilitated" },
];

function ContactPage() {
  return (
    <div className="min-h-screen pt-20 bg-background">

      {/* ── Full-bleed dark hero ─────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink text-white">
        {/* Meteor layer */}
        <Meteors number={30} />

        {/* Ambient glows */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/3 w-[600px] h-[500px] rounded-full"
            style={{ background: "radial-gradient(ellipse, oklch(0.65 0.21 30 / 0.18) 0%, transparent 65%)" }} />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full"
            style={{ background: "radial-gradient(ellipse, oklch(0.65 0.21 30 / 0.1) 0%, transparent 70%)" }} />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-36">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-8 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
                MR.HUB · Hyderabad
              </span>
              <h1 className="font-display text-5xl lg:text-7xl tracking-tight leading-[0.95] mb-6">
                Let's build the<br />
                <span className="text-brand">future</span><br />
                together.
              </h1>
              <p
                className="text-2xl text-white/50 mb-8"
                style={{ fontFamily: "var(--font-signature)" }}
              >
                Every great startup begins with one conversation.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:info@mallareddyuniversity.ac.in"
                  className="inline-flex items-center gap-2 rounded-full bg-brand text-white px-8 py-4 font-bold hover:brightness-110 hover:scale-105 transition-all shadow-[0_0_30px_rgba(249,115,22,0.4)]"
                >
                  Email Us <ArrowRight size={16} />
                </a>
                <a
                  href="tel:+919348161222"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 font-bold hover:bg-white/10 transition-all backdrop-blur-sm"
                >
                  Call Us
                </a>
              </div>
            </motion.div>

            {/* Right — stats */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid gap-4"
            >
              {stats.map(({ n, l }, i) => (
                <div
                  key={l}
                  className="flex items-center gap-6 rounded-2xl border border-white/10 bg-white/5 px-8 py-6 backdrop-blur-sm hover:border-brand/40 transition-all group"
                >
                  <p
                    className="text-4xl lg:text-5xl leading-none shrink-0"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "oklch(0.95 0.002 60)" }}
                  >
                    {n}
                  </p>
                  <div className="w-px h-10 bg-white/10" />
                  <p className="text-white/60 text-sm group-hover:text-white/80 transition-colors">{l}</p>
                </div>
              ))}
              <div className="rounded-2xl border border-white/10 bg-white/5 px-8 py-6 backdrop-blur-sm">
                <div className="flex gap-1 text-brand mb-3">
                  {[1,2,3,4,5].map(s => <Sparkles key={s} size={14} className="fill-brand" />)}
                </div>
                <p
                  className="text-lg text-white/80"
                  style={{ fontFamily: "var(--font-quote)", fontStyle: "italic" }}
                >
                  "MR.HUB helped us close our seed round in 19 days. Unbelievable network."
                </p>
                <p className="text-xs text-brand font-bold uppercase tracking-widest mt-3">— Priya Natarajan, Loomline</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Contact channels ─────────────────────────────────── */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        {/* gradient shadows */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 top-0 w-[350px] h-[350px] rounded-full bg-brand/5 blur-[120px]" />
          <div className="absolute right-0 bottom-0 w-[400px] h-[300px] rounded-full bg-brand/4 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-2">Reach us</p>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight mb-12">
            Three ways to connect.
          </h2>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Phone */}
            <motion.a
              href="tel:+919348161222"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}
              className="group relative overflow-hidden flex flex-col p-8 rounded-3xl bg-card border border-border hover:border-foreground/20 transition-all duration-500 shadow-soft hover:shadow-elev"
            >
              <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "radial-gradient(circle at top left, oklch(0.65 0.21 30 / 0.05), transparent 60%)" }} />
              <div className="h-14 w-14 rounded-2xl bg-foreground text-background flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <Phone className="h-6 w-6" />
              </div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-1">Phone</p>
              <p className="font-display text-2xl text-foreground mb-3 group-hover:text-brand transition-colors">
                +91 93481 61222
              </p>
              <p className="text-sm text-muted-foreground mb-6">Available during university working hours.</p>
              <div className="mt-auto flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground/40 group-hover:text-brand group-hover:gap-3 transition-all">
                Call Now <ArrowRight size={12} />
              </div>
            </motion.a>

            {/* Email — center featured */}
            <motion.a
              href="mailto:info@mallareddyuniversity.ac.in"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="group relative overflow-hidden flex flex-col p-8 rounded-3xl bg-ink text-white border border-white/10 hover:border-brand/40 transition-all duration-500 shadow-2xl scale-[1.02]"
            >
              <Meteors number={10} />
              <div
                aria-hidden
                className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-60 h-40 rounded-full"
                style={{ background: "radial-gradient(ellipse, oklch(0.65 0.21 30 / 0.25) 0%, transparent 70%)" }}
              />
              <div className="relative z-10 flex flex-col h-full">
                <div className="h-14 w-14 rounded-2xl bg-brand text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(249,115,22,0.4)]">
                  <Mail className="h-6 w-6" />
                </div>
                <p className="text-xs uppercase tracking-widest text-brand font-bold mb-1">Email</p>
                <p className="font-display text-xl text-white mb-3 group-hover:text-brand transition-colors break-all">
                  info@mallareddyuniversity.ac.in
                </p>
                <p className="text-sm text-white/50 mb-6">We typically respond within 24–48 hours.</p>
                <div className="mt-auto flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand group-hover:gap-3 transition-all">
                  Send Email <ArrowRight size={12} />
                </div>
              </div>
            </motion.a>

            {/* Location */}
            <motion.a
              href="https://maps.google.com/?q=Malla+Reddy+University+Hyderabad"
              target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="group relative overflow-hidden flex flex-col p-8 rounded-3xl bg-card border border-border hover:border-foreground/20 transition-all duration-500 shadow-soft hover:shadow-elev"
            >
              <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "radial-gradient(circle at bottom right, oklch(0.65 0.21 30 / 0.05), transparent 60%)" }} />
              <div className="h-14 w-14 rounded-2xl bg-foreground text-background flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <MapPin className="h-6 w-6" />
              </div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-1">Location</p>
              <p className="font-display text-2xl text-foreground mb-3 group-hover:text-brand transition-colors">
                Hyderabad Campus
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                Maisammaguda, Dulapally,<br />Hyderabad, Telangana 500043
              </p>
              <div className="mt-auto flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground/40 group-hover:text-brand group-hover:gap-3 transition-all">
                View Map <ArrowRight size={12} />
              </div>
            </motion.a>
          </div>

          {/* Divider with text */}
          <div className="flex items-center gap-6 my-16">
            <div className="flex-1 h-px bg-border" />
            <p
              className="text-xl text-muted-foreground/60 whitespace-nowrap"
              style={{ fontFamily: "var(--font-signature)" }}
            >
              or tell us about your idea
            </p>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Quick form row */}
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-3xl lg:text-4xl tracking-tight mb-4">
                  Drop us a message.
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Whether you're a founder, a mentor, an investor, or just curious about what we're building — we read every message.
                </p>
              </div>
              <motion.div 
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden rounded-3xl border border-border shadow-sm"
              >
                <img 
                  src={studentFoundersLab} 
                  alt="Student innovators in Malla Reddy University Innovation Laboratory"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                  <p className="text-white text-[10px] font-black uppercase tracking-widest">
                    MR.HUB Sandbox Incubator Laboratory
                  </p>
                </div>
              </motion.div>
            </div>
            <form className="grid gap-4" onSubmit={e => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground/40 transition-colors"
                />
                <input
                  id="contact-email"
                  type="email"
                  placeholder="Your email"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground/40 transition-colors"
                />
              </div>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="What's on your mind?"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground/40 transition-colors resize-none"
              />
              <button
                type="submit"
                className="rounded-full bg-ink text-white font-bold px-8 py-4 text-sm hover:bg-brand transition-all duration-300 shadow-lg"
              >
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
