import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ideas } from "@/lib/site-data";
import { useState, useMemo } from "react";
import { 
  ArrowLeft, 
  MapPin, 
  Target, 
  Lightbulb, 
  TrendingUp, 
  Banknote, 
  Lock, 
  Users, 
  BarChart3, 
  FileText,
  FileCheck,
  CheckCircle,
  Clock,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export const Route = createFileRoute("/ideas/$id")({
  loader: ({ params }) => {
    const idea = ideas.find((i) => i.id === params.id);
    if (!idea) throw notFound();
    return idea;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — Raising Seed on MR.HUB` },
          { name: "description", content: loaderData.pitch },
          { property: "og:title", content: `${loaderData.name} — ${loaderData.pitch}` },
          { property: "og:description", content: loaderData.problem ?? loaderData.pitch },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="font-display text-4xl">Idea not found.</h1>
      <Link to="/explore" className="mt-6 inline-flex items-center gap-2 text-brand">Browse all ideas</Link>
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <p>{error.message}</p>
      <button className="mt-4 text-brand" onClick={reset}>Retry</button>
    </div>
  ),
  component: IdeaPage,
});

function IdeaPage() {
  const idea = Route.useLoaderData();
  const [activeTab, setActiveTab] = useState<"pitch" | "metrics" | "team" | "vault">("pitch");
  const [requestedVaultAccess, setRequestedVaultAccess] = useState(false);

  const handleRequestVaultAccess = () => {
    setRequestedVaultAccess(true);
    toast.success("Security Clearance Requested!", {
      description: "Our compliance team will verify your investor credential and notify you within 2 hours."
    });
  };

  // Pre-compiled metric points for rendering speed (Speed & Latency Upgrade)
  const growthMetrics = useMemo(() => [
    { label: "Quarterly Growth", value: "+45% MoM", desc: "User acquisition traction" },
    { label: "Active Pipeline", value: "3 Pilots", desc: "Institutional contract signups" },
    { label: "CAC payback", value: "4.2 Months", desc: "Highly optimized unit economics" }
  ], []);

  return (
    <div className="bg-slate-50/20 min-h-screen">
      
      {/* Immersive Header Section */}
      <section className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand/5 via-transparent to-transparent pointer-events-none" />
        <div className="mx-auto max-w-5xl px-6 lg:px-10 py-16 lg:py-20 relative z-10">
          <Link to="/explore" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-ink font-bold uppercase tracking-wider transition-colors">
            <ArrowLeft size={12} /> Back to all startups
          </Link>
          
          <div className="mt-8 flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-widest">
            <span className="rounded-full bg-brand/10 text-brand px-3 py-1">{idea.category}</span>
            {idea.stage && <span className="rounded-full bg-slate-100 text-ink/80 px-3 py-1">{idea.stage}</span>}
            {idea.location && (
              <span className="inline-flex items-center gap-1 rounded-full border border-border text-muted-foreground px-3 py-1 font-medium">
                <MapPin size={11} />{idea.location}
              </span>
            )}
          </div>
          
          <h1 className="mt-6 font-display text-5xl lg:text-7xl tracking-tighter text-ink font-bold leading-[0.9]">
            {idea.name}<span className="text-brand">.</span>
          </h1>
          <p className="mt-6 text-xl text-muted-foreground max-w-3xl leading-relaxed">{idea.pitch}</p>
          <p className="mt-8 text-xs text-muted-foreground">
            Incubated founder: <span className="text-ink font-bold underline">{idea.founder}</span>
          </p>
        </div>
      </section>

      {/* Multi-Tab Workspace & Side Actions */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10 grid lg:grid-cols-[1.8fr_0.9fr] gap-12 items-start">
          
          {/* Main workspace */}
          <div className="space-y-8">
            
            {/* Elegant glassmorphic tabs switcher */}
            <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 overflow-x-auto no-scrollbar">
              {([
                { id: "pitch", label: "The Pitch", icon: Sparkles },
                { id: "metrics", label: "Traction & Metrics", icon: BarChart3 },
                { id: "team", label: "Founding Team", icon: Users },
                { id: "vault", label: "Data Room Vault", icon: Lock }
              ] as const).map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 whitespace-nowrap px-5 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-white text-brand shadow-sm"
                      : "text-muted-foreground hover:text-ink"
                  }`}
                >
                  <tab.icon size={13} /> {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="min-h-[300px]">
              <AnimatePresence mode="wait">
                {activeTab === "pitch" && (
                  <motion.div
                    key="pitch"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-10 bg-white rounded-3xl border border-border p-8 shadow-sm"
                  >
                    {idea.problem && (
                      <div>
                        <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-brand">
                          <Target size={14} /> The Problem
                        </p>
                        <p className="mt-4 text-base text-ink/90 leading-relaxed font-medium">{idea.problem}</p>
                      </div>
                    )}

                    {idea.solution && (
                      <div className="border-t border-slate-100 pt-8">
                        <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-brand">
                          <Lightbulb size={14} /> The Solution
                        </p>
                        <p className="mt-4 text-base text-ink/90 leading-relaxed font-medium">{idea.solution}</p>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === "metrics" && (
                  <motion.div
                    key="metrics"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-8 bg-white rounded-3xl border border-border p-8 shadow-sm"
                  >
                    <div>
                      <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-brand mb-4">
                        <TrendingUp size={14} /> Market Traction
                      </p>
                      <p className="text-base text-ink/90 leading-relaxed font-medium">{idea.traction || "Venture is currently developing pilot models with initial institutional sandboxes."}</p>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4 border-t border-slate-100 pt-8">
                      {growthMetrics.map((gm, i) => (
                        <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{gm.label}</p>
                          <p className="text-2xl font-display font-bold text-ink mt-2">{gm.value}</p>
                          <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">{gm.desc}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "team" && (
                  <motion.div
                    key="team"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white rounded-3xl border border-border p-8 shadow-sm"
                  >
                    <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-brand mb-6">
                      <Users size={14} /> Founders Portfolio
                    </p>
                    
                    <div className="flex items-center gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="h-14 w-14 rounded-full bg-brand/10 text-brand grid place-items-center font-bold text-xl shrink-0">
                        {idea.founder.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-ink">{idea.founder}</h4>
                        <p className="text-xs text-muted-foreground mt-0.5">Academic Lead & Student Builder</p>
                        <p className="text-xs text-brand font-bold mt-2 hover:underline cursor-pointer">View Builder Portfolio →</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "vault" && (
                  <motion.div
                    key="vault"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white rounded-3xl border border-border p-8 shadow-sm"
                  >
                    <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-brand mb-4">
                      <Lock size={14} /> Secure Venture Data Room
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                      Access financial models, investor briefs, legal incorporations, and complete pitch materials. Available only to accredited startup backers.
                    </p>

                    <div className="space-y-4">
                      {([
                        { name: "Full Startup Pitch Deck (PDF)", icon: FileText, size: "4.8 MB" },
                        { name: "Cap Table & Equity Breakdown", icon: FileCheck, size: "1.2 MB" },
                        { name: "Pilot & Sandbox Integration Docs", icon: Clock, size: "850 KB" }
                      ]).map((vaultDoc, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                          <div className="flex items-center gap-3">
                            <vaultDoc.icon className="text-brand shrink-0" size={18} />
                            <div>
                              <p className="text-xs font-bold text-ink">{vaultDoc.name}</p>
                              <p className="text-[10px] text-muted-foreground mt-0.5">{vaultDoc.size}</p>
                            </div>
                          </div>
                          
                          {requestedVaultAccess ? (
                            <span className="text-[10px] font-black uppercase text-brand tracking-wider bg-brand/5 border border-brand/20 px-3 py-1.5 rounded-lg flex items-center gap-1 animate-pulse">
                              Pending Verification
                            </span>
                          ) : (
                            <button
                              onClick={handleRequestVaultAccess}
                              className="text-[10px] font-black uppercase text-ink tracking-wider bg-white border border-border hover:border-brand/40 px-3.5 py-2 rounded-lg transition-all cursor-pointer shadow-sm"
                            >
                              Unlock File
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Right sidebar details round tracker */}
          <aside className="rounded-3xl border border-border bg-white p-8 shadow-sm sticky top-24 self-start">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Round Stage</p>
            <p className="mt-3 font-display text-4xl font-bold text-ink">{idea.funding}</p>
            <p className="text-[11px] text-muted-foreground mt-1">Target Raise Commitment</p>
            
            <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div 
                className="h-full bg-brand"
                initial={{ width: "0%" }}
                animate={{ width: `${idea.raised}%` }}
                transition={{ duration: 0.6 }}
              />
            </div>
            <p className="mt-3 text-xs font-bold text-brand">{idea.raised}% already committed</p>

            <button 
              onClick={() => toast.success("Interest Logged Successfully!", {
                description: `A direct connection brief has been dispatched to ${idea.founder}.`
              })}
              className="mt-8 w-full rounded-xl bg-brand text-white py-4 text-xs font-black uppercase tracking-widest hover:brightness-105 transition-all shadow-[0_10px_30px_rgba(249,115,22,0.2)] active:scale-95 cursor-pointer"
            >
              Express round interest
            </button>
            <button 
              onClick={handleRequestVaultAccess}
              className="mt-3 w-full rounded-xl border border-border text-ink py-4 text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all cursor-pointer"
            >
              Request full data room
            </button>
            <p className="mt-5 text-[10px] text-muted-foreground text-center leading-relaxed">
              * Verification requires active accredited investor certificate registry.
            </p>
          </aside>

        </div>
      </section>

    </div>
  );
}