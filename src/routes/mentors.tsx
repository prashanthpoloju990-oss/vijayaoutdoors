import { createFileRoute } from "@tanstack/react-router";
import { mentors } from "@/lib/site-data";
import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Search, Calendar, Clock, ArrowRight, UserCheck, Star } from "lucide-react";

export const Route = createFileRoute("/mentors")({
  head: () => ({
    meta: [
      { title: "Mentors & Advisors — MR.HUB" },
      { name: "description", content: "Unlimited 1:1 advisory access to startup builders, VC operators, and product leaders." },
      { property: "og:title", content: "Mentors — MR.HUB" },
      { property: "og:description", content: "Book operators who have built it before you." },
    ],
  }),
  component: MentorsPage,
});

const mockSlots = [
  { day: "Monday", slots: ["10:00 AM", "11:30 AM", "03:00 PM"] },
  { day: "Wednesday", slots: ["09:00 AM", "01:00 PM", "04:30 PM"] },
  { day: "Friday", slots: ["11:00 AM", "02:00 PM", "05:00 PM"] },
];

function MentorsPage() {
  const [search, setSearch] = useState("");
  const [selectedExpertise, setSelectedExpertise] = useState("All");
  const [activeBookingId, setActiveBookingId] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState(mockSlots[0].day);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Extract all unique expertises for fast static filtering
  const expertiseFilters = useMemo(() => {
    const set = new Set<string>();
    mentors.forEach(m => {
      m.expertise.split(",").forEach(exp => set.add(exp.trim()));
    });
    return ["All", ...Array.from(set).slice(0, 7)];
  }, []);

  // Optimized query filters (Speed & latency enhancement via useMemo)
  const filteredMentors = useMemo(() => {
    return mentors.filter(m => {
      const matchesSearch = 
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.role.toLowerCase().includes(search.toLowerCase()) ||
        m.expertise.toLowerCase().includes(search.toLowerCase());
      
      const matchesExpertise = 
        selectedExpertise === "All" ||
        m.expertise.includes(selectedExpertise);
      
      return matchesSearch && matchesExpertise;
    });
  }, [search, selectedExpertise]);

  const handleBookSession = useCallback((mentorName: string) => {
    if (!selectedTime) {
      toast.error("Please select a time slot");
      return;
    }
    toast.success("Advisory Session Scheduled!", {
      description: `Your 1:1 meeting with ${mentorName} on ${selectedDay} at ${selectedTime} has been registered.`
    });
    setActiveBookingId(null);
    setSelectedTime(null);
  }, [selectedDay, selectedTime]);

  return (
    <div className="bg-slate-50/30 min-h-screen">
      <section className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand/5 via-transparent to-transparent pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-28 relative z-10">
          <p className="text-xs uppercase tracking-widest text-brand font-black">Incubation Network</p>
          <h1 className="mt-4 font-display text-5xl lg:text-7xl tracking-tighter max-w-4xl text-ink leading-[0.9]">
            Operators who built it <br /> before you<span className="text-brand">.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-muted-foreground text-lg leading-relaxed">
            Access direct, unlimited 1:1 bookings with over 120+ vetted mentors, engineers, and growth leaders to accelerate your product decisions.
          </p>

          {/* Search and filter hub */}
          <div className="mt-12 flex flex-col md:flex-row gap-4 items-center justify-between border-t border-border pt-8">
            <div className="relative w-full md:max-w-md">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search mentors, companies, expertise..."
                className="w-full rounded-2xl border border-border bg-white pl-11 pr-4 py-3.5 text-sm text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 transition-all shadow-sm"
              />
            </div>
            
            <div className="flex bg-slate-100 p-1 rounded-xl overflow-x-auto no-scrollbar max-w-full">
              {expertiseFilters.map(exp => (
                <button
                  key={exp}
                  onClick={() => setSelectedExpertise(exp)}
                  className={`whitespace-nowrap px-4 py-2 text-xs font-bold rounded-lg transition-colors ${
                    selectedExpertise === exp
                      ? "bg-white text-ink shadow-sm"
                      : "text-muted-foreground hover:text-ink"
                  }`}
                >
                  {exp}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMentors.map((m) => {
              const isBooking = activeBookingId === m.id;
              return (
                <article 
                  key={m.id} 
                  className={`group rounded-[2rem] border bg-white p-8 transition-all duration-300 ${
                    isBooking ? "border-brand shadow-lg ring-1 ring-brand/10" : "border-border hover:border-brand/40 hover:shadow-elev"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span
                        className="h-14 w-14 rounded-2xl grid place-items-center font-display text-lg font-bold text-white shadow-md shrink-0"
                        style={{ background: m.tone }}
                      >
                        {m.initials}
                      </span>
                      <div>
                        <h3 className="font-display text-xl text-ink font-bold group-hover:text-brand transition-colors">{m.name}</h3>
                        <p className="text-xs text-muted-foreground font-medium mt-0.5">{m.role}</p>
                      </div>
                    </div>
                    <span className="flex text-brand/30 group-hover:text-brand transition-colors"><Star size={14} className="fill-current" /></span>
                  </div>
                  
                  <p className="mt-6 text-sm text-muted-foreground leading-relaxed min-h-[60px]">{m.bio}</p>
                  
                  <div className="mt-6 border-t border-slate-100 pt-4 flex flex-wrap gap-1.5">
                    {m.expertise.split(",").map((exp, i) => (
                      <span key={i} className="text-[10px] font-bold text-ink/70 bg-slate-100 px-2.5 py-1 rounded-full">
                        {exp.trim()}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-8 border-t border-slate-100 pt-6">
                    {!isBooking ? (
                      <button
                        onClick={() => {
                          setActiveBookingId(m.id);
                          setSelectedTime(null);
                        }}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-ink text-white py-3 text-xs font-bold uppercase tracking-wider hover:bg-brand transition-all cursor-pointer"
                      >
                        Book 1:1 Advisory <ArrowRight size={12} />
                      </button>
                    ) : (
                      <button
                        onClick={() => setActiveBookingId(null)}
                        className="w-full text-center text-xs font-bold text-muted-foreground hover:text-ink transition-colors pb-4"
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>

                  {/* Sliding booking engine */}
                  <AnimatePresence>
                    {isBooking && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden mt-4 bg-slate-50 rounded-2xl p-4 border border-border"
                      >
                        <div className="flex items-center gap-2 text-xs font-black text-ink uppercase tracking-wider mb-3">
                          <Calendar size={13} className="text-brand" /> Select Advisory Day
                        </div>
                        <div className="grid grid-cols-3 gap-2 mb-4">
                          {mockSlots.map(slot => (
                            <button
                              key={slot.day}
                              onClick={() => {
                                setSelectedDay(slot.day);
                                setSelectedTime(null);
                              }}
                              className={`py-2 px-1 text-[10px] font-bold rounded-lg border text-center transition-all ${
                                selectedDay === slot.day 
                                  ? "bg-brand border-brand text-white shadow-sm" 
                                  : "bg-white border-border text-muted-foreground hover:border-brand/40"
                              }`}
                            >
                              {slot.day}
                            </button>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 text-xs font-black text-ink uppercase tracking-wider mb-3">
                          <Clock size={13} className="text-brand" /> Available Hours
                        </div>
                        <div className="grid grid-cols-3 gap-2 mb-4">
                          {mockSlots.find(s => s.day === selectedDay)?.slots.map(t => (
                            <button
                              key={t}
                              onClick={() => setSelectedTime(t)}
                              className={`py-2 px-1 text-[10px] font-bold rounded-lg border text-center transition-all ${
                                selectedTime === t 
                                  ? "bg-ink border-ink text-white shadow-sm" 
                                  : "bg-white border-border text-muted-foreground hover:border-brand/30"
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>

                        <button
                          onClick={() => handleBookSession(m.name)}
                          className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand text-white py-3 text-[10px] font-bold uppercase tracking-wider hover:brightness-105 transition-all cursor-pointer shadow-md"
                        >
                          Confirm Booking <UserCheck size={12} />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>

          {filteredMentors.length === 0 && (
            <div className="mt-16 text-center border-2 border-dashed border-border rounded-[2rem] py-20 bg-white">
              <p className="text-muted-foreground font-medium">No active mentors found matching your filters.</p>
              <button 
                onClick={() => { setSearch(""); setSelectedExpertise("All"); }}
                className="mt-4 text-xs font-bold text-brand uppercase tracking-wider underline"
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