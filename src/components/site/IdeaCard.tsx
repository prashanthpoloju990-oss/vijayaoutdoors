import type { Idea } from "@/lib/site-data";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Handshake, Star } from "lucide-react";
import { toast } from "sonner";
import { useState, useEffect, useCallback } from "react";

export function IdeaCard({ idea }: { idea: Idea }) {
  const [isStarred, setIsStarred] = useState(false);

  useEffect(() => {
    try {
      const watchlist = JSON.parse(localStorage.getItem("mrhub_watchlist") || "[]");
      setIsStarred(watchlist.includes(idea.id));
    } catch {
      // Safe fallback
    }
  }, [idea.id]);

  const toggleStar = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      const watchlist = JSON.parse(localStorage.getItem("mrhub_watchlist") || "[]") as string[];
      let updated: string[];
      if (watchlist.includes(idea.id)) {
        updated = watchlist.filter(id => id !== idea.id);
        setIsStarred(false);
        toast.success("Removed from Watchlist", {
          description: `${idea.name} has been removed from your deal tracker.`
        });
      } else {
        updated = [...watchlist, idea.id];
        setIsStarred(true);
        toast.success("Added to Watchlist!", {
          description: `You are now tracking funding updates for ${idea.name}.`
        });
      }
      localStorage.setItem("mrhub_watchlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("mrhub_watchlist_update"));
    } catch {
      // Safe fallback
    }
  }, [idea.id, idea.name]);

  return (
    <Link
      to="/ideas/$id"
      params={{ id: idea.id }}
      className="group relative block rounded-[2.5rem] border border-border bg-white p-8 transition-all duration-300 hover:border-brand/40 hover:shadow-elev hover:-translate-y-1"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 text-[9px] font-black tracking-widest uppercase">
            <span className="inline-flex items-center rounded-full bg-brand/10 text-brand px-2.5 py-1">
              Batch {idea.batch || "S26"}
            </span>
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-ink/80">
              {idea.category}
            </span>
            {idea.stage && (
              <span className="inline-flex items-center rounded-full border border-border px-2.5 py-1 text-muted-foreground">
                {idea.stage}
              </span>
            )}
          </div>
          <h3 className="mt-4 text-xl font-display font-bold text-ink group-hover:text-brand transition-colors">{idea.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2 min-h-[40px]">{idea.pitch}</p>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Watchlist Star Toggle */}
          <button
            onClick={toggleStar}
            className={`h-8 w-8 rounded-xl border flex items-center justify-center transition-all active:scale-90 ${
              isStarred 
                ? "bg-brand/10 border-brand text-brand shadow-sm" 
                : "border-border text-muted-foreground hover:text-brand hover:border-brand/30"
            }`}
          >
            <Star size={14} className={isStarred ? "fill-current text-brand" : ""} />
          </button>

          <span className="h-8 w-8 shrink-0 grid place-items-center rounded-xl border border-border text-muted-foreground transition-colors group-hover:bg-ink group-hover:text-white group-hover:border-ink">
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="text-ink font-bold">Raising {idea.funding}</span>
          <span className="font-semibold text-brand">{idea.raised}% committed</span>
        </div>
        
        {/* Raised progress bar */}
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-brand transition-all duration-700"
            style={{ width: `${idea.raised}%` }}
          />
        </div>
        
        <div className="mt-4 flex items-center justify-between text-[11px] text-muted-foreground">
          <span className="font-medium text-ink/75">By {idea.founder}</span>
          {idea.location && (
            <span className="inline-flex items-center gap-1 font-medium"><MapPin size={11} />{idea.location}</span>
          )}
        </div>
        
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toast.success("Introduction Request Sent", {
              description: `We've notified ${idea.founder} that you're interested in ${idea.name}.`,
            });
          }}
          className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-ink text-white py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-brand transition-all active:scale-95 shadow-md"
        >
          <Handshake size={14} /> Request Introduction
        </button>
      </div>
    </Link>
  );
}