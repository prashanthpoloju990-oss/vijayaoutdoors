import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { 
  LogOut, 
  User, 
  Briefcase, 
  Mail, 
  Activity, 
  Calendar, 
  CheckCircle, 
  Award, 
  Cpu, 
  Clock, 
  Rocket, 
  FileEdit,
  Globe
} from "lucide-react";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

const milestones = [
  { step: "01", name: "Problem & Customer Validation", desc: "Speak to 30 customers and define the core problem.", status: "completed" },
  { step: "02", name: "MVP Concept & Prototype", desc: "Build a single-feature prototype and deploy to users.", status: "completed" },
  { step: "03", name: "Launch & Pilot", desc: "Sign pilot agreements and reach your first active customers.", status: "current" },
  { step: "04", name: "Fundraising & Demo Day", desc: "Prepare investment memos, cap tables, and pitch decks.", status: "locked" }
];

function ProfilePage() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [pitchLink, setPitchLink] = useState("https://mrhub.in/deck/demo");
  const [isEditingDeck, setIsEditingDeck] = useState(false);
  const [creditsClaimed, setCreditsClaimed] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/login" });
    }
  }, [isAuthenticated, navigate]);

  // Fast static calculation to optimize rendering speeds
  const activeMilestone = useMemo(() => milestones.find(m => m.status === "current"), []);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate({ to: "/" });
    toast.success("Successfully signed out");
  };

  const handleClaimCredits = () => {
    setCreditsClaimed(true);
    toast.success("Compute Credits Provisioned!", {
      description: "$10,000 AWS & Azure cloud activation key has been sent to your email."
    });
  };

  const handleSaveDeck = () => {
    setIsEditingDeck(false);
    toast.success("Pitch deck link updated successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-foreground px-6 py-12 lg:py-24 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Upper stats bar with subtle transitions */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* Left profile block */}
          <div className="w-full md:w-1/3 space-y-6">
            <div className="rounded-[2.5rem] bg-white border border-border p-8 shadow-sm">
              <div className="h-24 w-24 rounded-2xl bg-brand/10 text-brand grid place-items-center mx-auto mb-6 shadow-md">
                <User size={40} />
              </div>
              <h1 className="text-2xl font-display text-ink text-center font-bold">{user.name}</h1>
              <p className="text-center text-brand font-bold text-sm mt-1 uppercase tracking-widest">{user.role}</p>
              
              <div className="mt-8 space-y-4 border-t border-slate-100 pt-6">
                <div className="flex items-center gap-3 text-muted-foreground text-sm">
                  <Mail size={16} className="text-brand shrink-0" />
                  <span className="truncate">{user.email}</span>
                </div>
                {user.company && (
                  <div className="flex items-center gap-3 text-muted-foreground text-sm">
                    <Briefcase size={16} className="text-brand shrink-0" />
                    <span>{user.company}</span>
                  </div>
                )}
              </div>

              <button
                onClick={handleLogout}
                className="w-full mt-10 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-ink px-5 py-3.5 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
              >
                <LogOut size={14} /> Sign out
              </button>
            </div>

            {/* Quick Actions / Ecosystem Grants */}
            <div className="rounded-[2.5rem] bg-white border border-border p-8 shadow-sm">
              <h3 className="font-display text-lg text-ink font-bold mb-4 flex items-center gap-2">
                <Award size={18} className="text-brand" /> Ecosystem Perks
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-3">
                    <Cpu className="text-brand" size={20} />
                    <div>
                      <p className="text-xs font-black uppercase text-ink tracking-wider">AWS Credits</p>
                      <p className="text-[11px] text-muted-foreground">$10k Free Compute</p>
                    </div>
                  </div>
                  <button 
                    disabled={creditsClaimed}
                    onClick={handleClaimCredits}
                    className={`text-[10px] font-black uppercase tracking-wider px-3.5 py-2 rounded-lg transition-all ${
                      creditsClaimed 
                        ? "bg-emerald-100 text-emerald-700 border border-emerald-200" 
                        : "bg-brand text-white hover:brightness-105"
                    }`}
                  >
                    {creditsClaimed ? "Claimed" : "Claim"}
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-3">
                    <Globe className="text-brand" size={20} />
                    <div>
                      <p className="text-xs font-black uppercase text-ink tracking-wider">Domains & SaaS</p>
                      <p className="text-[11px] text-muted-foreground">Free 1-Yr Sandbox</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground bg-slate-200 px-3 py-2 rounded-lg">Unlocked</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right workspace block */}
          <div className="w-full md:w-2/3 space-y-6">
            
            {/* Upper quick stats grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="rounded-[2rem] bg-white border border-border p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-xl bg-brand/10 text-brand grid place-items-center">
                    <Activity size={20} />
                  </div>
                  <h3 className="text-ink font-bold">Venture Status</h3>
                </div>
                <p className="text-4xl font-display text-ink font-bold">Cohort W26</p>
                <p className="text-xs text-muted-foreground mt-2">Active incubation member of MR.HUB.</p>
              </div>

              <div className="rounded-[2rem] bg-white border border-border p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-xl bg-brand/10 text-brand grid place-items-center">
                    <Calendar size={20} />
                  </div>
                  <h3 className="text-ink font-bold">1:1 Advisories</h3>
                </div>
                <p className="text-4xl font-display text-ink font-bold">1 Scheduled</p>
                <p className="text-xs text-muted-foreground mt-2">Upcoming mentorship session this week.</p>
              </div>
            </div>

            {/* Upgrade 5 Checklist: Cohort Progress Milestones */}
            <div className="rounded-[2.5rem] bg-white border border-border p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <Rocket className="text-brand" size={22} />
                <div>
                  <h3 className="font-display text-xl text-ink font-bold">Incubation Milestones</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Your official cohort curriculum pathway.</p>
                </div>
              </div>

              <div className="space-y-6 relative before:absolute before:left-5 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
                {milestones.map((m) => {
                  const isCompleted = m.status === "completed";
                  const isCurrent = m.status === "current";
                  return (
                    <div key={m.step} className="flex gap-6 relative">
                      <div className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 font-bold text-xs ${
                        isCompleted 
                          ? "bg-brand/10 border-brand text-brand" 
                          : isCurrent 
                          ? "bg-ink border-ink text-white shadow-md animate-pulse" 
                          : "bg-slate-50 border-slate-200 text-muted-foreground"
                      }`}>
                        {isCompleted ? <CheckCircle size={16} /> : m.step}
                      </div>
                      <div>
                        <h4 className="font-bold text-ink text-base">{m.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{m.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Pitch Deck Manager */}
            <div className="rounded-[2.5rem] bg-white border border-border p-8 shadow-sm">
              <h3 className="font-display text-lg text-ink font-bold mb-2">Venture Data Room</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Keep your pitch materials up to date to guarantee seamless matching during Demo Day sessions.
              </p>
              
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-brand/10 rounded-xl grid place-items-center text-brand">
                    <FileEdit size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-ink uppercase tracking-wider">Startup Pitch Deck</p>
                    {isEditingDeck ? (
                      <input 
                        value={pitchLink}
                        onChange={e => setPitchLink(e.target.value)}
                        className="mt-1 w-full bg-white border border-border text-xs px-2 py-1 rounded"
                      />
                    ) : (
                      <p className="text-[11px] text-muted-foreground truncate">{pitchLink}</p>
                    )}
                  </div>
                </div>
                
                {isEditingDeck ? (
                  <button 
                    onClick={handleSaveDeck}
                    className="text-xs font-bold bg-brand text-white px-4 py-2 rounded-xl"
                  >
                    Save
                  </button>
                ) : (
                  <button 
                    onClick={() => setIsEditingDeck(true)}
                    className="text-xs font-bold border border-border hover:bg-white hover:border-brand/40 px-4 py-2 rounded-xl transition-all"
                  >
                    Update Deck
                  </button>
                )}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
