import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { events } from "@/lib/site-data";
import {
  Calendar,
  MapPin,
  Users,
  ArrowRight,
  Clock,
  Mic,
  Trophy,
  Coffee,
  Laptop,
  Zap,
  X,
  Send,
  Ticket
} from "lucide-react";
import eventImg from "@/assets/startup_expo.jpg";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Ecosystem Events — MR.HUB" },
      {
        name: "description",
        content: "Register for upcoming pitch nights, demo days, and venture dinners at MR.HUB.",
      },
    ],
  }),
  component: EventsPage,
});

function FormatIcon({ format }: { format: string }) {
  const f = format.toLowerCase();
  if (f.includes("virtual") || f.includes("online"))
    return <Laptop size={14} />;
  if (f.includes("hybrid")) return <Zap size={14} />;
  if (f.includes("conference") || f.includes("summit"))
    return <Mic size={14} />;
  if (f.includes("invite") || f.includes("dinner"))
    return <Coffee size={14} />;
  return <Trophy size={14} />;
}

function Countdown({ target }: { target: string }) {
  const parse = (s: string) => {
    const clean = s.replace(/,/g, "").trim();
    const d = new Date(clean + " 2026");
    return isNaN(d.getTime()) ? null : d;
  };
  const targetDate = parse(target);

  const calc = () => {
    if (!targetDate) return null;
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) return null;
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      mins: Math.floor((diff % 3600000) / 60000),
    };
  };

  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 60000);
    return () => clearInterval(id);
  }, []);

  if (!t) return null;
  return (
    <div className="flex items-center gap-3 mt-5">
      {[
        { v: t.days, l: "days" },
        { v: t.hours, l: "hrs" },
        { v: t.mins, l: "min" },
      ].map(({ v, l }) => (
        <div
          key={l}
          className="text-center bg-brand/10 border border-brand/20 rounded-lg px-3 py-2 min-w-[52px]"
        >
          <p className="font-display text-2xl text-brand leading-none">{v}</p>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
            {l}
          </p>
        </div>
      ))}
      <p className="text-xs text-muted-foreground">until event</p>
    </div>
  );
}

function formatStyle(f: string) {
  const s = f.toLowerCase();
  if (s.includes("virtual") || s.includes("online"))
    return "bg-blue-500/10 text-blue-400 border-blue-500/20";
  if (s.includes("hybrid"))
    return "bg-purple-500/10 text-purple-400 border-purple-500/20";
  if (s.includes("invite"))
    return "bg-amber-500/10 text-amber-400 border-amber-500/20";
  return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
}

const FILTERS = ["All", "In person", "Hybrid", "Virtual", "Invite-only"];

function EventsPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [activeRSVP, setActiveRSVP] = useState<any | null>(null);
  
  // Registration Inputs
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpEmail, setRsvpEmail] = useState("");
  const [attendeeType, setAttendeeType] = useState("Student Builder");

  const featured = events[0];
  const rest = events.filter((e) => e.id !== featured.id);

  const filtered =
    filter === "All"
      ? rest
      : rest.filter(
          (e) => e.format.toLowerCase() === filter.toLowerCase()
        );

  const handleRSVPClick = useCallback((e: React.MouseEvent, eventObj: any) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error("Authentication Required!", {
        description: "Please sign in or create an account to reserve ecosystem passes and attend cohorts."
      });
      navigate({ to: "/login" });
      return;
    }
    setActiveRSVP(eventObj);
  }, [isAuthenticated, navigate]);

  const handleRSVPSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName || !rsvpEmail) {
      toast.error("Please fill in name and email");
      return;
    }
    toast.success("RSVP Confirmed Successfully!", {
      description: `Your custom access pass QR for ${activeRSVP?.title} has been transmitted to ${rsvpEmail}.`
    });
    setActiveRSVP(null);
    setRsvpName("");
    setRsvpEmail("");
  }, [rsvpName, rsvpEmail, activeRSVP]);

  return (
    <div className="bg-slate-50/20 min-h-screen">
      
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src={eventImg}
            alt="Startup expo background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full z-0"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.65 0.21 30 / 0.12) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28 grid lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brand font-black">
              <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
              Live events 2026
            </span>
            <h1 className="mt-4 font-display text-5xl lg:text-7xl tracking-tighter text-white leading-[0.95]">
              Where Founders, <br /> Mentors <span className="text-brand">&amp;</span> Capital Meet.
            </h1>
            <p className="mt-6 text-lg text-white/70 max-w-md leading-relaxed">
              Pitch nights, demo days, AMAs, deep-tech summits and exclusive founder dinners — in-person and online across India.
            </p>
            <p
              className="mt-2 text-xl"
              style={{ fontFamily: "var(--font-signature)", color: "oklch(0.65 0.21 30 / 0.85)" }}
            >
              Show up. Connections change everything.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/pitch"
                className="inline-flex items-center gap-2 rounded-xl bg-brand text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:brightness-105 transition-all shadow-md animate-pulse"
              >
                Apply to demo <ArrowRight size={14} />
              </Link>
              <a
                href="#upcoming"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:border-brand/40 transition-colors"
              >
                See all events
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[              { n: "6+", l: "Events in 2026" },
              { n: "3,000+", l: "Expected attendees" },
              { n: "120+", l: "Speakers & mentors" },
              { n: "₹84M+", l: "Capital facilitated" },
            ].map(({ n, l }) => (
              <div
                key={l}
                className="reveal rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 shadow-sm"
              >
                <p
                  className="text-4xl leading-none font-bold"
                  style={{ fontFamily: "var(--font-display)", color: "oklch(0.65 0.21 30)" }}
                >
                  {n}
                </p>
                <p className="mt-2 text-xs font-semibold text-white/60">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Event */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs uppercase tracking-widest text-brand font-black mb-6">
            Featured spotlight
          </p>
          <div className="group grid lg:grid-cols-12 gap-0 rounded-[2.5rem] overflow-hidden border border-border bg-white shadow-elev hover:border-brand/40 transition-all duration-500">
            <div className="lg:col-span-7 smooth-zoom relative">
              <img
                src={eventImg}
                alt={featured.title}
                loading="lazy"
                width={1280}
                height={900}
                className="w-full h-72 lg:h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/40" />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 text-[9px] px-3.5 py-1.5 rounded-full bg-brand text-white font-black uppercase tracking-widest shadow">
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                Featured
              </span>
            </div>
            
            <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-center">
              <h2 className="font-display text-3xl lg:text-4xl leading-tight font-bold text-ink">
                {featured.title}
              </h2>
              <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Calendar size={15} className="text-brand" />
                  {featured.date}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={15} className="text-brand" />
                  {featured.city}
                </p>
                <p className="flex items-center gap-2">
                  <Users size={15} className="text-brand" />
                  {featured.audience}
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={15} className="text-brand" />
                  {featured.format}
                </p>
              </div>
              <Countdown target={featured.date} />
              
              <div className="mt-8 flex flex-wrap gap-3">
                <button 
                  onClick={(e) => handleRSVPClick(e, featured)}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand text-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all shadow-md cursor-pointer"
                >
                  Reserve a seat <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming schedule grid */}
      <section id="upcoming" className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-brand font-black mb-2">
                Ecosystem Schedule
              </p>
              <h2 className="font-display text-3xl lg:text-4xl text-ink font-bold">
                Upcoming events
              </h2>
            </div>
            
            <div className="flex flex-wrap gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-200 w-max max-w-full">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-xs px-4 py-2 rounded-xl transition-all font-bold cursor-pointer ${
                    filter === f
                      ? "bg-white text-brand shadow-sm"
                      : "text-muted-foreground hover:text-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.length === 0 && (
              <p className="col-span-3 text-muted-foreground py-12 text-center">
                No events match this filter.
              </p>
            )}
            {filtered.map((e, i) => (
              <article
                key={e.id}
                className="group flex flex-col justify-between rounded-[2.5rem] border border-border bg-white p-8 hover:border-brand/40 hover:shadow-elev transition-all duration-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-6">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[9px] px-3 py-1.5 rounded-full border font-black uppercase tracking-widest ${formatStyle(e.format)}`}
                    >
                      <FormatIcon format={e.format} />
                      {e.format}
                    </span>
                    <span className="text-xs text-muted-foreground font-semibold">
                      {e.date}
                    </span>
                  </div>

                  <h3 className="font-display text-xl leading-snug group-hover:text-brand transition-colors font-bold text-ink mb-4">
                    {e.title}
                  </h3>

                  <div className="flex flex-col gap-2 text-xs text-muted-foreground border-t border-slate-100 pt-4">
                    <p className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-brand" /> {e.city}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Users size={12} className="text-brand" /> {e.audience}
                    </p>
                  </div>
                </div>

                <button 
                  onClick={(e) => handleRSVPClick(e, e)}
                  className="mt-6 w-full rounded-xl bg-ink text-white py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-brand transition-all cursor-pointer shadow-sm"
                >
                  Register pass →
                </button>
              </article>
            ))}
          </div>

          {/* newsletter strip */}
          <div className="mt-20 rounded-[2.5rem] bg-ink text-white p-10 lg:p-14 grid lg:grid-cols-2 gap-8 items-center border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand/10 to-transparent pointer-events-none" />
            <div className="relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand mb-2">
                Stay in the loop
              </p>
              <h3 className="font-display text-3xl lg:text-4xl font-bold">
                Never miss a Demo Day.
              </h3>
              <p className="mt-3 text-sm text-white/50 max-w-sm leading-relaxed">
                Get early notifications for upcoming cohort demo days, founder dinners, and investor matching schedules.
              </p>
            </div>
            <div className="relative z-10 flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="you@startup.com"
                id="events-email"
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand"
              />
              <button 
                onClick={() => toast.success("Subscribed successfully!", { description: "You are added to the VIP tech expo alerts database." })}
                className="rounded-xl bg-brand text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:brightness-105 transition-all whitespace-nowrap cursor-pointer shadow-md"
              >
                Notify me
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* RSVP Dynamic Modal Panel */}
      <AnimatePresence>
        {activeRSVP && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-2xl relative border border-border"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
                <div className="flex items-center gap-2.5">
                  <Ticket className="text-brand animate-bounce" size={20} />
                  <div>
                    <h4 className="font-bold text-lg text-ink">Ecosystem Pass RSVP</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{activeRSVP.title}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveRSVP(null)}
                  className="h-8 w-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-muted-foreground hover:text-ink cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>

              <form onSubmit={handleRSVPSubmit} className="space-y-5">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Your Name</label>
                  <input 
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder="Jane Smith"
                    className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Email Address</label>
                  <input 
                    required
                    type="email"
                    value={rsvpEmail}
                    onChange={(e) => setRsvpEmail(e.target.value)}
                    placeholder="jane@university.edu"
                    className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Attendee Profile Role</label>
                  <select 
                    value={attendeeType} 
                    onChange={(e) => setAttendeeType(e.target.value)}
                    className="w-full rounded-xl border border-border px-4 py-3 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-brand"
                  >
                    <option>Student Builder</option>
                    <option>Startup Founder</option>
                    <option>Accredited Syndicate Backer</option>
                    <option>General Tech Enthusiast</option>
                  </select>
                </div>
                
                <div className="border-t border-slate-100 pt-6 mt-6 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveRSVP(null)}
                    className="px-6 py-3.5 rounded-xl border border-border text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-ink cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand text-white px-8 py-3.5 text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all shadow-md cursor-pointer"
                  >
                    Claim Access Pass <Send size={12} />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}