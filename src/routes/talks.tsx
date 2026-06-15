import { createFileRoute } from "@tanstack/react-router";
import { podcasts } from "@/lib/site-data";
import { Play, Headset, Mic2, Calendar, X, Youtube, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/talks")({
  head: () => ({
    meta: [
      { title: "MR.HUB Talks — Podcast Series" },
      { name: "description", content: "The voice of student founders. Watch masterclasses and deep-dives with operators." },
    ],
  }),
  component: TalksPage,
});

// Robust YouTube ID extractor
function getYoutubeId(url: string) {
  if (!url) return "";
  if (url.includes("youtu.be/")) {
    return url.split("youtu.be/")[1]?.split("?")[0] || "";
  }
  if (url.includes("v=")) {
    return url.split("v=")[1]?.split("&")[0] || "";
  }
  return "";
}

function TalksPage() {
  const [selectedVideo, setSelectedVideo] = useState<any | null>(null);

  const handlePlayVideo = useCallback((e: React.MouseEvent, p: any) => {
    e.preventDefault();
    setSelectedVideo(p);
  }, []);

  const handleShare = useCallback((e: React.MouseEvent, title: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Share Link Copied!", {
        description: `Link to "${title}" has been added to your clipboard.`
      });
    }
  }, []);

  const highlightVideo = {
    title: "How to Pitch Your Startup in 3 Minutes",
    host: "with Michael Seibel (YC)",
    duration: "12 min",
    topic: "The masterclass on delivering a high-impact startup pitch that gets results.",
    videoUrl: "https://youtu.be/Pydut1BMlBw?si=B1KxXmYcuEe7AMGg",
    thumbnail: "https://img.youtube.com/vi/Pydut1BMlBw/maxresdefault.jpg"
  };

  return (
    <div className="bg-slate-50/20 min-h-screen">
      
      {/* Hero Section */}
      <section className="relative pt-16 pb-16 lg:pt-24 lg:pb-24 overflow-hidden bg-ink text-white">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <img
            src={highlightVideo.thumbnail}
            alt="Talks cover thumbnail"
            className="w-full h-full object-cover object-center blur-md scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-[10px] font-black text-brand uppercase tracking-[0.2em] mb-6"
            >
              <Mic2 size={12} /> The Voice of MR.HUB
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-5xl lg:text-7xl tracking-tighter text-white font-bold"
            >
              MR.HUB Talks<span className="text-brand">.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-xl text-white/70 leading-relaxed"
            >
              Bespoke conversations with the founders, investors, and technical architects building the next generation of global startups from India.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Featured Highlight Section */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="group relative rounded-[2.5rem] border border-slate-200 bg-black p-2 shadow-2xl overflow-hidden aspect-[16/9] md:aspect-[21/9]">
            {/* Cinematic Background */}
            <div className="absolute inset-0 z-0">
              <img 
                src={highlightVideo.thumbnail} 
                alt="Highlight Podcast" 
                className="h-full w-full object-cover opacity-60 transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>

            <div className="relative z-10 h-full flex flex-col justify-end p-8 lg:p-16 max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="rounded-full bg-brand px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-[0_0_30px_rgba(249,115,22,0.4)]">
                  Highlight Episode
                </span>
                <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em]">Foundational Series • ESSENTIAL</span>
              </div>
              
              <h2 className="font-display text-3xl lg:text-5xl text-white leading-[1.1] tracking-tight mb-6 font-bold">
                {highlightVideo.title}<span className="text-brand">.</span>
              </h2>
              
              <p className="text-white/70 text-lg mb-8 line-clamp-2 max-w-xl leading-relaxed">
                {highlightVideo.topic}
              </p>
              
              <div className="flex items-center gap-6">
                <button 
                  onClick={(e) => handlePlayVideo(e, highlightVideo)}
                  className="flex items-center gap-3 rounded-full bg-white text-black px-8 py-4 font-bold transition-all hover:scale-105 hover:bg-brand hover:text-white group shadow-2xl cursor-pointer"
                >
                  <Play size={20} fill="currentColor" className="group-hover:fill-white" /> Start Watching
                </button>
                <div className="flex -space-x-3 items-center">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-10 w-10 rounded-full border-2 border-black bg-muted overflow-hidden shadow-lg">
                            <img src={`https://i.pravatar.cc/100?img=${i+30}`} alt="Guest" />
                        </div>
                    ))}
                    <div className="h-10 w-10 rounded-full border-2 border-black bg-brand/40 backdrop-blur-md grid place-items-center text-[10px] font-black text-white shadow-lg">
                        +TRUST
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Archive Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-brand mb-4">Complete Series</h3>
              <h2 className="font-display text-4xl text-ink tracking-tight mb-4 font-bold">Past Conversations<span className="text-brand">.</span></h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Browse our full library of deep-dives, technical demos, and ecosystem insights.
              </p>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground bg-slate-50 px-4 py-2 rounded-full border border-slate-200">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Live: 5 Masterclass Episodes
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {podcasts.map((p, i) => (
              <div 
                key={p.title} 
                onClick={(e) => handlePlayVideo(e, p)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-video rounded-[2rem] overflow-hidden mb-6 border border-slate-200 shadow-md bg-slate-100">
                  <img 
                    src={p.thumbnail} 
                    alt={p.title} 
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-[2px]">
                    <div className="h-16 w-16 rounded-full bg-brand text-white grid place-items-center shadow-[0_0_40px_rgba(249,115,22,0.6)] scale-75 group-hover:scale-100 transition-all duration-500">
                      <Play size={24} fill="currentColor" />
                    </div>
                  </div>
                  {/* Tags */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10">
                    <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-black text-white uppercase tracking-wider">{p.duration}</span>
                    <span className="bg-brand/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-black text-white uppercase tracking-wider shadow-lg">Talks</span>
                  </div>
                </div>
                
                <div className="px-1">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-8 bg-brand/30 rounded-full" />
                      <span className="text-[10px] font-black text-brand uppercase tracking-[0.2em]">{p.host}</span>
                    </div>
                    <button 
                      onClick={(e) => handleShare(e, p.title)}
                      className="text-muted-foreground hover:text-brand transition-colors p-1"
                    >
                      <Share2 size={14} />
                    </button>
                  </div>
                  <h4 className="font-display text-2.5xl text-ink leading-[1.2] group-hover:text-brand transition-colors mb-3 font-bold">
                    {p.title}
                  </h4>
                  <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                    {p.topic}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cinematic YouTube Player Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-4xl bg-slate-900 rounded-[2.5rem] p-2 shadow-2xl relative border border-white/10 overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 bg-slate-950 text-white rounded-t-[2.2rem]">
                <div className="flex items-center gap-2">
                  <Youtube className="text-brand" size={18} />
                  <span className="font-bold text-sm truncate max-w-md lg:max-w-xl">{selectedVideo.title}</span>
                </div>
                <button 
                  onClick={() => setSelectedVideo(null)}
                  className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
              
              <div className="aspect-video w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${getYoutubeId(selectedVideo.videoUrl)}?autoplay=1`}
                  title={selectedVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
