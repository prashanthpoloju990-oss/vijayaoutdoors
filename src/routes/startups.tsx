import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, useMemo, useCallback } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building2,
  Filter,
  Heart,
  LineChart,
  Rocket,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import heroIllustration from "../assets/incubator_collaboration.png";
import swooshBanner from "../assets/WhatsApp Image 2026-05-12 at 5.23.33 PM.jpeg";
import { toggleUpvote } from "@/lib/startup-actions";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/startups")({
  head: () => ({
    meta: [
      { title: "Ecosystem Startups — MR.HUB" },
      { name: "description", content: "Showcase your student ideas, get validation, and attract accredited syndicate backing." },
    ],
  }),
  component: StartupsPage,
});

interface FeaturedStartup {
  name: string;
  pitch: string;
  category: string;
  stage: string;
  funding: string;
  upvotes: number;
  supporters: number;
}

const initialStartups: FeaturedStartup[] = [
  {
    name: "PulseGrid",
    pitch: "AI-powered energy optimization for multi-site retail chains.",
    category: "AI",
    stage: "MVP",
    funding: "INR 80L",
    upvotes: 348,
    supporters: 42,
  },
  {
    name: "ClinicOS",
    pitch: "A modern operating system for independent clinics and labs.",
    category: "SaaS",
    stage: "Growth",
    funding: "Open",
    upvotes: 271,
    supporters: 31,
  },
  {
    name: "FleetMint",
    pitch: "Instant trade finance for last-mile logistics operators.",
    category: "Fintech",
    stage: "Idea",
    funding: "INR 35L",
    upvotes: 219,
    supporters: 27,
  },
  {
    name: "CampusLoop",
    pitch: "Hyperlocal marketplace for university communities.",
    category: "EdTech",
    stage: "MVP",
    funding: "Open",
    upvotes: 188,
    supporters: 22,
  },
  {
    name: "AgriLens",
    pitch: "Satellite-driven crop forecasting for SME farmers.",
    category: "AI",
    stage: "Growth",
    funding: "INR 1.2Cr",
    upvotes: 164,
    supporters: 19,
  },
  {
    name: "HavenDesk",
    pitch: "Secure client onboarding for boutique law firms.",
    category: "SaaS",
    stage: "Idea",
    funding: "Open",
    upvotes: 141,
    supporters: 16,
  },
];

const spotlightList = [
  {
    icon: <Sparkles className="text-brand" size={24} />,
    title: "Syndicate Access",
    desc: "Direct access to pre-vetted co-investments and deep-tech micro-funds.",
    linkText: "Request syndicate pass",
    to: "/investors"
  },
  {
    icon: <Users className="text-brand" size={24} />,
    title: "Founder Matching",
    desc: "Get paired with peer technical co-founders or strategic design leaders.",
    linkText: "Find matches",
    to: "/pitch"
  },
  {
    icon: <LineChart className="text-brand" size={24} />,
    title: "Demo Day Fast-track",
    desc: "High-completeness applications receive primary listing flags in front of global seed angels.",
    linkText: "Pitch deck setup",
    to: "/pitch"
  }
];

function StartupsPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [upvoted, setUpvoted] = useState<string[]>([]);
  const [localUpvotes, setLocalUpvotes] = useState<Record<string, number>>({
    "PulseGrid": 348,
    "ClinicOS": 271,
    "FleetMint": 219,
    "CampusLoop": 188,
    "AgriLens": 164,
    "HavenDesk": 141,
  });

  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [supportedStartups, setSupportedStartups] = useState<string[]>([]);
  const [followedStartups, setFollowedStartups] = useState<string[]>([]);

  useEffect(() => {
    const cookies = document.cookie.split("; ");
    const upvoteCookie = cookies.find(row => row.startsWith("upvoted_startups="));
    if (upvoteCookie) {
      setUpvoted(decodeURIComponent(upvoteCookie.split("=")[1]).split(",").filter(Boolean));
    }
  }, []);

  const handleUpvote = useCallback(async (name: string) => {
    if (!isAuthenticated) {
      toast.error("Authentication Required!", {
        description: "Please sign in or create an account to upvote early-stage technology."
      });
      navigate({ to: "/login" });
      return;
    }
    const result = await toggleUpvote({ data: name });
    if (result.success) {
      if (result.isUpvoted) {
        setUpvoted(prev => [...prev, name]);
        setLocalUpvotes(prev => ({ ...prev, [name]: prev[name] + 1 }));
        toast.success(`Upvoted ${name}!`, {
          description: "Thanks for validating student-built technology."
        });
      } else {
        setUpvoted(prev => prev.filter(n => n !== name));
        setLocalUpvotes(prev => ({ ...prev, [name]: prev[name] - 1 }));
      }
    }
  }, [isAuthenticated, navigate]);

  const handleSupport = useCallback((name: string) => {
    if (!isAuthenticated) {
      toast.error("Authentication Required!", {
        description: "Please sign in or create an account to support sandbox ventures."
      });
      navigate({ to: "/login" });
      return;
    }
    if (supportedStartups.includes(name)) {
      setSupportedStartups(prev => prev.filter(n => n !== name));
      toast.info(`Removed support for ${name}`);
    } else {
      setSupportedStartups(prev => [...prev, name]);
      toast.success(`Supporting ${name}!`, {
        description: "You've been added to their strategic advisory roster."
      });
    }
  }, [supportedStartups, isAuthenticated, navigate]);

  const handleFollowUpdates = useCallback((name: string) => {
    if (!isAuthenticated) {
      toast.error("Authentication Required!", {
        description: "Please sign in or create an account to follow build logs."
      });
      navigate({ to: "/login" });
      return;
    }
    if (followedStartups.includes(name)) {
      setFollowedStartups(prev => prev.filter(n => n !== name));
      toast.info(`Unfollowed ${name}`);
    } else {
      setFollowedStartups(prev => [...prev, name]);
      toast.success(`Following ${name}!`, {
        description: "You will receive real-time build updates and monthly reports."
      });
    }
  }, [followedStartups, isAuthenticated, navigate]);

  const handleIntroRequest = useCallback((name: string) => {
    if (!isAuthenticated) {
      toast.error("Authentication Required!", {
        description: "Please sign in or create an account to request founder introductions."
      });
      navigate({ to: "/login" });
      return;
    }
    toast.success("Introduction Request Routed!", {
      description: `Our operations team is dispatching a pipeline connect with the founders of ${name}.`
    });
  }, [isAuthenticated, navigate]);

  const filteredStartups = useMemo(() => {
    if (activeFilter === "All") return initialStartups;
    if (activeFilter === "Trending") {
      return [...initialStartups].sort((a, b) => (localUpvotes[b.name] || b.upvotes) - (localUpvotes[a.name] || a.upvotes));
    }
    if (activeFilter === "New") return initialStartups.slice().reverse();
    if (activeFilter === "Most Supported") {
      return [...initialStartups].sort((a, b) => b.supporters - a.supporters);
    }
    
    return initialStartups.filter(
      (s) => 
        s.category === activeFilter || 
        s.stage === activeFilter
    );
  }, [activeFilter, localUpvotes]);

  return (
    <>
      <div className="bg-slate-50/20 min-h-screen">
        
        {/* Hero */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
              <div className="max-w-3xl">
                <p className="text-xs uppercase tracking-widest text-brand font-black mb-3">
                  MR.HUB Directory
                </p>
                <h1 className="mt-3 font-display text-5xl lg:text-7xl tracking-tighter text-ink leading-[0.95]">
                  Turn Your Ideas Into <br /> Funded <span className="text-brand">Startups.</span>
                </h1>
                <p className="mt-5 text-muted-foreground text-lg max-w-xl">
                  Showcase your sandbox concepts, collect peer validation, and get matched with seed-stage angel investors.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to="/pitch"
                    className="inline-flex items-center gap-2 rounded-xl bg-ink text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-brand transition-all shadow-md"
                  >
                    Submit Your Idea <ArrowUpRight size={14} />
                  </Link>
                  <Link
                    to="/explore"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-ink transition hover:border-brand/40"
                  >
                    Explore Portfolio <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 rounded-[2.5rem] border border-border bg-card shadow-sm" />
                <img
                  src={heroIllustration}
                  alt="Founders collaborating around a product roadmap"
                  className="relative rounded-[2rem] border border-border shadow-sm w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Directory Filters */}
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-brand font-black">Ecosystem Directory</p>
                <h2 className="mt-2 font-display text-3xl tracking-tight text-ink font-bold">Filter &amp; Discover</h2>
              </div>
              <div className="flex flex-wrap gap-2 text-sm bg-slate-50 p-1.5 rounded-2xl border border-slate-200 w-max max-w-full overflow-x-auto no-scrollbar">
                {[
                  "All",
                  "AI",
                  "SaaS",
                  "Fintech",
                  "EdTech",
                  "Idea",
                  "MVP",
                  "Growth",
                  "Trending",
                  "New",
                  "Most Supported",
                ].map((label) => (
                  <button
                    key={label}
                    onClick={() => setActiveFilter(label)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeFilter === label
                        ? "bg-white text-brand shadow-sm border border-slate-100"
                        : "text-muted-foreground hover:text-ink"
                    }`}
                  >
                    <Filter size={12} /> {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Startups Grid */}
        <section className="py-20 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
              <div>
                <p className="text-xs uppercase tracking-widest text-brand font-black">Directory Listings</p>
                <h2 className="mt-3 font-display text-3xl lg:text-4xl text-ink font-bold">
                  Interactive Discover Hub
                </h2>
              </div>
              <Link to="/explore" className="text-sm font-bold text-brand inline-flex items-center gap-1 hover:gap-2 transition-all">
                Browse all portfolio <ArrowUpRight size={14} />
              </Link>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStartups.map((startup) => (
                <article
                  key={startup.name}
                  className="group flex flex-col justify-between rounded-[2.5rem] border border-border bg-white p-8 hover:border-brand/40 hover:shadow-elev transition-all duration-300"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-ink/75">
                          {startup.category}
                        </span>
                        <h3 className="mt-3 font-display text-2.5xl text-ink font-bold group-hover:text-brand transition-colors">{startup.name}</h3>
                      </div>
                      <span className="rounded-xl border border-border px-3 py-1.5 text-xs text-muted-foreground font-semibold bg-slate-50">
                        {startup.stage}
                      </span>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {startup.pitch}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground border-t border-slate-100 pt-4">
                      <span className="inline-flex items-center gap-1">
                        Funding Goal: <strong className="text-ink font-bold">{startup.funding}</strong>
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-8 border-t border-slate-100 pt-5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-6">
                      <span className="inline-flex items-center gap-1">
                        <TrendingUp size={14} className="text-brand" /> {localUpvotes[startup.name] || startup.upvotes} upvotes
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users size={14} className="text-brand" /> {startup.supporters + (supportedStartups.includes(startup.name) ? 1 : 0)} supporters
                      </span>
                    </div>
                    
                    <div className="flex flex-col gap-2.5">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleUpvote(startup.name)}
                          className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                            upvoted.includes(startup.name)
                              ? "border-brand bg-brand text-white"
                              : "border-border text-ink hover:border-brand/40 bg-white"
                          }`}
                        >
                          <ArrowUp size={14} /> {upvoted.includes(startup.name) ? "Upvoted" : "Upvote"}
                        </button>
                        <button
                          onClick={() => handleSupport(startup.name)}
                          className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                            supportedStartups.includes(startup.name)
                              ? "border-red-500 bg-red-500 text-white"
                              : "border-border text-ink hover:border-red-400 bg-white"
                          }`}
                        >
                          <Heart size={14} /> {supportedStartups.includes(startup.name) ? "Supported" : "Support"}
                        </button>
                      </div>
                      <Link
                        to="/explore"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-ink text-white py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-brand transition-all shadow-sm text-center"
                      >
                        View Details <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredStartups.length === 0 && (
              <div className="py-16 text-center border-2 border-dashed border-border rounded-[2.5rem] mt-6">
                <p className="text-muted-foreground font-medium">No startups found matching this specific tag directory.</p>
                <button
                  onClick={() => setActiveFilter("All")}
                  className="mt-3 text-xs font-bold text-brand uppercase tracking-wider underline cursor-pointer"
                >
                  Reset directory filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Startup Spotlight */}
        <section className="py-20 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
              <div>
                <p className="text-xs uppercase tracking-widest text-brand font-black">Startup Spotlight</p>
                <h2 className="mt-3 font-display text-3xl lg:text-4xl text-ink font-bold">
                  Deep Venture Spotlights
                </h2>
              </div>
              <Link to="/explore" className="text-sm font-bold text-brand inline-flex items-center gap-1 hover:gap-2 transition-all">
                View all spotlights <ArrowUpRight size={14} />
              </Link>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-6">
              {spotlightList.map((item) => (
                <div key={item.name} className="rounded-[2.5rem] border border-border bg-white p-8 shadow-soft flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2.5xl text-ink font-bold">{item.name}</h3>
                        <p className="mt-1 text-xs text-brand font-bold uppercase tracking-widest">{item.category}</p>
                      </div>
                      <span className="rounded-full bg-brand/5 border border-brand/20 px-3 py-1.5 text-xs text-brand font-bold">
                        {item.stage}
                      </span>
                    </div>
                    
                    <div className="mt-6 grid gap-3.5 text-sm text-muted-foreground border-t border-slate-100 pt-5">
                      <span className="inline-flex items-start gap-2.5">
                        <BadgeCheck size={16} className="mt-0.5 text-brand shrink-0" />
                        <span><strong>Problem:</strong> {item.problem}</span>
                      </span>
                      <span className="inline-flex items-start gap-2.5">
                        <Sparkles size={16} className="mt-0.5 text-brand shrink-0" />
                        <span><strong>Idea:</strong> {item.idea}</span>
                      </span>
                      <span className="inline-flex items-start gap-2.5">
                        <LineChart size={16} className="mt-0.5 text-brand shrink-0" />
                        <span><strong>Why it matters:</strong> {item.impact}</span>
                      </span>
                      <span className="inline-flex items-start gap-2.5">
                        <Briefcase size={16} className="mt-0.5 text-brand shrink-0" />
                        <span><strong>Progress:</strong> {item.progress}</span>
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
                    <button
                      onClick={() => handleIntroRequest(item.name)}
                      className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-xs font-bold uppercase tracking-wider text-ink bg-white transition hover:border-brand/40 cursor-pointer shadow-sm"
                    >
                      Request Intro <ArrowUpRight size={14} />
                    </button>
                    <button
                      onClick={() => handleFollowUpdates(item.name)}
                      className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold uppercase tracking-wider transition shadow-sm cursor-pointer ${
                        followedStartups.includes(item.name)
                          ? "bg-brand text-white"
                          : "bg-ink text-white hover:bg-brand"
                      }`}
                    >
                      {followedStartups.includes(item.name) ? "Following Updates" : "Follow Updates"} <ArrowUp size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits banner */}
        <section className="py-20 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="rounded-[2.5rem] border border-border bg-white p-10 lg:p-12 shadow-soft flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-3xl lg:text-4xl text-ink font-bold">
                  Looking to invest in promising student ideas?
                </h2>
                <p className="mt-3 text-sm text-muted-foreground max-w-xl">
                  Explore a secure, curated directory of vetted startup ideas with active data rooms.
                </p>
              </div>
              <Link
                to="/investors"
                className="inline-flex items-center gap-2 rounded-xl bg-ink text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest shadow-md hover:bg-brand transition-all"
              >
                Go to Syndicate Page <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="py-20 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="relative overflow-hidden rounded-[3rem] border border-border bg-slate-950 p-10 lg:p-12 shadow-2xl">
              <img
                src={swooshBanner}
                alt="Decorative banner"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full object-cover opacity-30"
              />
              <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 z-10">
                <div>
                  <h2 className="font-display text-3xl lg:text-4.5xl text-white leading-tight font-bold">
                    Your idea deserves to be seen. <br /> Start building today.
                  </h2>
                  <p className="mt-3 text-sm text-white/50 max-w-xl">
                    Launch your startup profile and start gathering peer validation and institutional support.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/pitch"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest shadow-md hover:brightness-105 transition-all"
                  >
                    Submit Pitch <ArrowUpRight size={14} />
                  </Link>
                  <Link
                    to="/explore"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-white/10 transition-all"
                  >
                    Explore Active Ideas <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
