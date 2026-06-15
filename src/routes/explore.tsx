import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, useEffect, useCallback } from "react";
import { ideas } from "@/lib/site-data";
import { IdeaCard } from "@/components/site/IdeaCard";
import { Search, Filter, Layers, Activity, Star, ArrowRight, Bookmark } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Startup Directory — MR.HUB" },
      { name: "description", content: "Search and filter through the portfolio of startups built at MR.HUB." },
    ],
  }),
  component: ExplorePage,
});

const categories = ["All", "AI", "Fintech", "ClimateTech", "HealthTech", "AgriTech", "Food"];
const stages = ["All", "Idea", "Pre-seed", "Seed", "Series A"];
const batches = ["All", "S26", "W25"];

function ExplorePage() {
  const [cat, setCat] = useState("All");
  const [stage, setStage] = useState("All");
  const [batch, setBatch] = useState("All");
  const [q, setQ] = useState("");
  const [watchlistOnly, setWatchlistOnly] = useState(false);
  const [watchlistIds, setWatchlistIds] = useState<string[]>([]);

  // Fast direct load of watchlist from storage
  const syncWatchlist = useCallback(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("mrhub_watchlist") || "[]");
      setWatchlistIds(saved);
    } catch {
      // Safe fallback
    }
  }, []);

  useEffect(() => {
    syncWatchlist();
    window.addEventListener("mrhub_watchlist_update", syncWatchlist);
    return () => window.removeEventListener("mrhub_watchlist_update", syncWatchlist);
  }, [syncWatchlist]);

  const featured = useMemo(() => ideas.find(i => i.isFeatured), []);

  // Upgraded Performance optimization: pre-compiled double filtering paths (Speed & Latency Enhancement)
  const filtered = useMemo(() => {
    return ideas.filter((i) =>
      (cat === "All" || i.category === cat) &&
      (stage === "All" || i.stage === stage) &&
      (batch === "All" || i.batch === batch) &&
      (!watchlistOnly || watchlistIds.includes(i.id)) &&
      (q === "" || (i.name + (i.pitch || "") + (i.founder || "")).toLowerCase().includes(q.toLowerCase()))
    );
  }, [cat, stage, batch, q, watchlistOnly, watchlistIds]);

  return (
    <div className="bg-slate-50/20 min-h-screen">
      {/* Directory Header */}
      <section className="bg-white py-16 lg:py-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand/5 to-transparent pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-black uppercase tracking-widest text-brand mb-4">INCUBATION PORTFOLIO</p>
              <h1 className="font-display text-5xl lg:text-7xl tracking-tighter text-ink leading-[0.9]">
                MR.HUB Portfolio <br /> Startups<span className="text-brand">.</span>
              </h1>
              <p className="mt-8 max-w-xl text-muted-foreground text-lg leading-relaxed">
                Search active university startups raising seed rounds. Filter by sector, stage, and cohort batch to track deal flow.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <Link 
                  to="/investors"
                  className="inline-flex items-center gap-2 rounded-xl bg-ink text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand transition-all shadow-md"
                >
                  Investor Portal <ArrowRight size={12} />
                </Link>
              </div>
            </div>
            
            {featured && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-5"
              >
                <Link
                  to="/ideas/$id"
                  params={{ id: featured.id }}
                  className="relative block group rounded-3xl border border-brand/20 bg-white p-8 shadow-xl hover:border-brand/40 transition-all cursor-pointer"
                >
                  <div className="absolute -top-3 right-6 rounded-full bg-brand px-4 py-1.5 text-[9px] font-black text-white uppercase tracking-wider shadow-md flex items-center gap-1.5">
                    <Star size={11} fill="white" className="animate-spin-slow" /> Featured Spotlight
                  </div>
                  
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-14 w-14 rounded-2xl bg-brand/10 text-brand grid place-items-center font-bold text-2xl">
                      {featured.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-display text-2xl text-ink font-bold group-hover:text-brand transition-colors">{featured.name}</h3>
                      <p className="text-xs text-brand font-bold uppercase tracking-wider mt-0.5">Batch {featured.batch} · {featured.category}</p>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {featured.pitch}
                  </p>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Active Round</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-brand uppercase tracking-wider">
                      View details <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Sticky Filters & Search Control Hub */}
      <section className="sticky top-16 z-40 bg-white/90 backdrop-blur-xl py-4">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 flex flex-col xl:flex-row gap-4 items-start xl:items-center justify-between">
          
          {/* Search bar */}
          <div className="relative w-full xl:max-w-xs flex gap-2">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search startups, keywords..."
                className="w-full rounded-2xl border border-border bg-white pl-11 pr-4 py-3 text-sm text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 transition-all shadow-sm"
              />
            </div>
            
            {/* Watchlist Toggle */}
            <button
              onClick={() => setWatchlistOnly(w => !w)}
              className={`px-4 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                watchlistOnly 
                  ? "bg-brand border-brand text-white shadow-sm" 
                  : "bg-white border-border text-muted-foreground hover:border-brand/40"
              }`}
            >
              <Bookmark size={14} className={watchlistOnly ? "fill-current" : ""} />
              <span className="hidden sm:inline">Watchlist</span>
            </button>
          </div>

          {/* Filters lists */}
          <div className="flex flex-col lg:flex-row gap-4 w-full xl:w-auto overflow-hidden">
            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-muted-foreground shrink-0" />
              <div className="flex bg-slate-100 p-1 rounded-xl overflow-x-auto no-scrollbar">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    className={`whitespace-nowrap px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                      cat === c
                        ? "bg-white text-ink shadow-sm"
                        : "text-muted-foreground hover:text-ink"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Stage Filter */}
            <div className="flex items-center gap-2">
              <Layers size={14} className="text-muted-foreground shrink-0" />
              <div className="flex bg-slate-100 p-1 rounded-xl overflow-x-auto no-scrollbar">
                {stages.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStage(s)}
                    className={`whitespace-nowrap px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                      stage === s
                        ? "bg-white text-ink shadow-sm"
                        : "text-muted-foreground hover:text-ink"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Batch Filter */}
            <div className="flex items-center gap-2">
              <Activity size={14} className="text-muted-foreground shrink-0" />
              <div className="flex bg-slate-100 p-1 rounded-xl overflow-x-auto no-scrollbar">
                {batches.map((b) => (
                  <button
                    key={b}
                    onClick={() => setBatch(b)}
                    className={`whitespace-nowrap px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                      batch === b
                        ? "bg-white text-ink shadow-sm"
                        : "text-muted-foreground hover:text-ink"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Portfolio grid block */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm font-semibold text-muted-foreground">Showing {filtered.length} startups</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((i) => (
              <IdeaCard key={i.name} idea={i} />
            ))}
          </div>
          
          {filtered.length === 0 && (
            <div className="mt-16 py-20 text-center border-2 border-dashed border-border rounded-[2.5rem] bg-white">
              <p className="text-muted-foreground font-medium">No startups found matching your filter criteria.</p>
              <button 
                onClick={() => { setCat("All"); setStage("All"); setQ(""); setWatchlistOnly(false); }}
                className="mt-4 text-xs font-bold text-brand uppercase tracking-wider underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
