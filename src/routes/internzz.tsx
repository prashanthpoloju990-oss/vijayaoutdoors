import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useCallback } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Compass,
  Sparkles,
  Search,
  MessageCircle,
  TrendingUp,
  X,
  Send,
  CheckCircle2
} from "lucide-react";
import heroImage from "@/assets/hero-founders.jpg";
import previewImage from "@/assets/event-pitch.jpg";
import cardsImage from "@/assets/campus.jpg";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export const Route = createFileRoute("/internzz")({
  head: () => ({
    meta: [
      { title: "Internzz Opportunities — MR.HUB" },
      { name: "description", content: "Find internships that actually build your future at MR.HUB." },
    ],
  }),
  component: InternzzPage,
});

interface InternshipRole {
  role: string;
  company: string;
  type: string;
  stipend: string;
  category: string;
  description: string;
}

const allInternships: InternshipRole[] = [
  {
    role: "Frontend Developer Intern",
    company: "PulseGrid",
    type: "Remote",
    stipend: "₹10k–₹15k",
    category: "Tech",
    description: "Help build the next generation utility grid monitoring dashboard using React and Tailwind."
  },
  {
    role: "Product Designer Intern",
    company: "ClinicOS",
    type: "Hybrid",
    stipend: "₹12k–₹18k",
    category: "Design",
    description: "Design premium glassmorphic workflows and user onboarding screens for clinics across India."
  },
  {
    role: "Growth Marketing Intern",
    company: "CampusLoop",
    type: "Remote",
    stipend: "₹8k–₹12k",
    category: "Marketing",
    description: "Lead university ambassador growth campaigns and execute localized student user onboarding campaigns."
  },
  {
    role: "Deep Tech AI Engineer",
    company: "AgriLens",
    type: "Hybrid",
    stipend: "₹15k–₹25k",
    category: "AI / ML",
    description: "Optimize satellite computer vision algorithms and spatial dataset rendering paths."
  },
  {
    role: "Operations Associate",
    company: "FleetMint",
    type: "On-site",
    stipend: "₹12k–₹16k",
    category: "Business",
    description: "Help streamline day-to-day warehouse pilot deployment projects and logistics accounts."
  }
];

function InternzzPage() {
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const [activeApplication, setActiveApplication] = useState<InternshipRole | null>(null);
  
  // Application form state
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPortfolio, setApplicantPortfolio] = useState("");
  const [applicantCover, setApplicantCover] = useState("");

  const handleApplyClick = useCallback((e: React.MouseEvent, role: InternshipRole) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveApplication(role);
  }, []);

  const handleFormSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail) {
      toast.error("Please fill in name and email");
      return;
    }
    toast.success("Application Dispatched!", {
      description: `Your profile has been forwarded to the hiring team at ${activeApplication?.company}.`
    });
    setActiveApplication(null);
    setApplicantName("");
    setApplicantEmail("");
    setApplicantPortfolio("");
    setApplicantCover("");
  }, [applicantName, applicantEmail, activeApplication]);

  const filteredRoles = useMemo(() => {
    if (selectedCat === "All") return allInternships;
    return allInternships.filter(r => r.category === selectedCat);
  }, [selectedCat]);

  return (
    <>
      <div className="bg-slate-50/20 min-h-screen">
        
        {/* Hero Section */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
              <div>
                <p className="text-xs uppercase tracking-widest text-brand font-black mb-3">MR.HUB INTERNZZ</p>
                <h1 className="mt-3 font-display text-5xl lg:text-7xl tracking-tighter text-ink leading-[0.95]">
                  Find Internships That <br /> Actually Build Your <span className="text-brand">Future.</span>
                </h1>
                <p className="mt-5 text-muted-foreground text-lg max-w-xl">
                  Work directly with seed-stage startups incubated at MR.HUB. Skip static exercises — ship real production code.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#listings"
                    className="inline-flex items-center gap-2 rounded-xl bg-ink text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-brand transition-all shadow-md"
                  >
                    Browse Opportunities <ArrowUpRight size={14} />
                  </a>
                  <Link
                    to="/startups"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-ink transition hover:border-brand/40"
                  >
                    Post Opportunity
                  </Link>
                </div>
              </div>
              
              <div className="grid gap-4">
                <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
                  <img src={heroImage} alt="Internzz community" className="h-56 w-full object-cover" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
                    <img src={previewImage} alt="Internzz previews" className="h-40 w-full object-cover" />
                  </div>
                  <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
                    <img src={cardsImage} alt="Internzz listings" className="h-40 w-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Strip */}
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-3 gap-6 text-center">
              {[
                { k: "500+", l: "Student Signups" },
                { k: "45+", l: "Active Startups Hiring" },
                { k: "18 Days", l: "Average Match Time" },
              ].map((stat) => (
                <div key={stat.l} className="rounded-2xl border border-slate-100 bg-slate-50/50 p-5">
                  <p className="font-display text-2xl lg:text-3xl text-ink font-bold">{stat.k}</p>
                  <p className="mt-1 text-[10px] uppercase font-black tracking-wider text-muted-foreground">{stat.l}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Filter Categories */}
        <section className="py-16 bg-white" id="listings">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-brand font-black">Filter Roles</p>
                <h2 className="font-display text-3xl tracking-tight text-ink mt-2">Active Roles by Category</h2>
              </div>
              <span className="text-xs font-bold text-muted-foreground">Showing {filteredRoles.length} openings</span>
            </div>
            
            <div className="flex flex-wrap gap-2.5 mb-10 bg-slate-50 p-1.5 rounded-2xl border border-slate-200 w-max max-w-full overflow-x-auto no-scrollbar">
              {["All", "Tech", "Design", "Marketing", "AI / ML", "Business"].map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCat(c)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedCat === c
                      ? "bg-white text-brand shadow-sm"
                      : "text-muted-foreground hover:text-ink"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Opportunities Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRoles.map((role) => (
                <div
                  key={role.role}
                  className="group relative flex flex-col justify-between rounded-[2.5rem] border border-border p-8 bg-white transition-all duration-300 hover:border-brand/40 hover:shadow-elev"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-ink/75">
                          {role.category}
                        </span>
                        <h3 className="mt-4 font-display text-2xl text-ink font-bold group-hover:text-brand transition-colors">{role.role}</h3>
                        <p className="mt-1 text-sm text-brand font-bold">{role.company}</p>
                      </div>
                      <span className="h-10 w-10 shrink-0 rounded-xl border border-border flex items-center justify-center text-muted-foreground group-hover:bg-ink group-hover:text-white transition-colors">
                        <Briefcase size={16} />
                      </span>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {role.description}
                    </p>
                  </div>
                  
                  <div className="mt-8 border-t border-slate-100 pt-5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-6">
                      <span className="inline-flex items-center rounded-full bg-brand/5 border border-brand/20 px-2.5 py-1 text-brand font-bold">
                        {role.type}
                      </span>
                      <span className="font-semibold text-ink">Stipend: {role.stipend}</span>
                    </div>
                    
                    <button
                      onClick={(e) => handleApplyClick(e, role)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-ink text-white py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-brand transition-all shadow-md cursor-pointer"
                    >
                      Apply Now <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredRoles.length === 0 && (
              <div className="py-16 text-center border-2 border-dashed border-border rounded-[2.5rem]">
                <p className="text-muted-foreground font-medium">No active openings found in this category.</p>
                <button
                  onClick={() => setSelectedCat("All")}
                  className="mt-3 text-xs font-bold text-brand uppercase tracking-wider underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Dynamic Interactive Application Slide-over Modal */}
        <AnimatePresence>
          {activeApplication && (
            <div className="fixed inset-0 z-50 flex items-center justify-end p-4 sm:p-6 bg-ink/30 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, x: 200 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 200 }}
                className="w-full max-w-lg bg-white h-full rounded-[2.5rem] p-8 shadow-2xl overflow-y-auto relative flex flex-col justify-between border-l border-border"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="text-brand" size={20} />
                      <div>
                        <h4 className="font-bold text-lg text-ink">Apply for Internship</h4>
                        <p className="text-xs text-muted-foreground mt-0.5">{activeApplication.role} · {activeApplication.company}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setActiveApplication(null)}
                      className="h-8 w-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-muted-foreground hover:text-ink cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Your Name</label>
                      <input 
                        required
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="Jane Smith"
                        className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Email Address</label>
                      <input 
                        required
                        type="email"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="jane@university.edu"
                        className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Portfolio or Github Link</label>
                      <input 
                        value={applicantPortfolio}
                        onChange={(e) => setApplicantPortfolio(e.target.value)}
                        placeholder="https://github.com/janesmith"
                        className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Brief Cover Pitch</label>
                      <textarea 
                        value={applicantCover}
                        onChange={(e) => setApplicantCover(e.target.value)}
                        rows={4}
                        placeholder="Introduce yourself and list recent projects built..."
                        className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand resize-none"
                      />
                    </div>
                  </form>
                </div>

                <div className="border-t border-slate-100 pt-6 mt-6 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setActiveApplication(null)}
                    className="px-6 py-3.5 rounded-xl border border-border text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-ink cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleFormSubmit}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand text-white px-8 py-3.5 text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all shadow-md cursor-pointer"
                  >
                    Submit Application <Send size={12} />
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </>
  );
}
