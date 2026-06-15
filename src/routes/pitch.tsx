import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useCallback } from "react";
import { ArrowRight, ArrowLeft, CheckCircle2, Upload, Sparkles, Rocket, Target, LineChart, Briefcase, Brain, Lightbulb } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/pitch")({
  head: () => ({
    meta: [
      { title: "Pitch Your Venture — MR.HUB" },
      { name: "description", content: "Submit your startup idea to the MR.HUB investment committee and get matched with seed investors." },
    ],
  }),
  component: PitchPage,
});

function PitchPage() {
  const { isAuthenticated } = useAuth();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    founderName: "",
    email: "",
    startupName: "",
    oneLinePitch: "",
    category: "AI",
    stage: "Idea",
    fundingRequired: "",
    traction: "",
    problem: "",
    solution: ""
  });

  const updateFormData = useCallback((field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="bg-slate-50/20 min-h-screen pt-28 pb-32 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full" />
        </div>
        <div className="relative max-w-lg w-full mx-auto px-6 z-10">
          <div className="rounded-[2.5rem] border border-border bg-white p-10 lg:p-14 shadow-2xl text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent pointer-events-none" />
            <div className="relative z-10">
              <div className="h-16 w-16 rounded-2xl bg-brand/10 text-brand grid place-items-center mx-auto mb-6">
                <Rocket size={28} />
              </div>
              <h2 className="font-display text-3xl text-ink font-bold mb-4">Authentication Required</h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                You must be logged in to access the Venture Pitch Launchpad. Join MR.HUB to package your idea, track traction, and get matched with seed investors.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand text-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all shadow-md"
                >
                  Create Account
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white text-ink px-6 py-3.5 text-xs font-bold uppercase tracking-wider hover:border-brand/40 transition-all"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Upgrade 2: Simulated Dynamic Pitch Completeness Score (useMemo for maximum rendering speed)
  const completenessScore = useMemo(() => {
    let score = 0;
    if (formData.founderName) score += 10;
    if (formData.email) score += 10;
    if (formData.startupName) score += 15;
    if (formData.oneLinePitch) score += 15;
    if (formData.problem) score += 15;
    if (formData.solution) score += 15;
    if (formData.fundingRequired) score += 10;
    if (formData.traction) score += 10;
    return score;
  }, [formData]);

  // Upgrade 2: Contextual AI Advisor suggestions based on current active step
  const aiTips = useMemo(() => {
    switch (step) {
      case 1:
        return {
          title: "Founder Alignment",
          text: "Make sure to use an active communication email. Founders with complete profiles receive matching calls 40% faster.",
          icon: <Briefcase className="text-brand" size={18} />
        };
      case 2:
        return {
          title: "Crafting the Hook",
          text: "A world-class one-line pitch explains exactly WHO you help, WHAT you build, and WHY it's 10x better. Keep it under 20 words.",
          icon: <Sparkles className="text-brand" size={18} />
        };
      case 3:
        return {
          title: "Market Mechanics",
          text: "SaaS and AI categories are highly competitive. Clearly state if you are leveraging proprietary university research models.",
          icon: <Target className="text-brand" size={18} />
        };
      case 4:
        return {
          title: "Demonstrating Momentum",
          text: "If you are in the 'Idea' stage, traction can represent user waitlists, pilot agreements, or letters of intent (LOI).",
          icon: <LineChart className="text-brand" size={18} />
        };
      case 5:
        return {
          title: "Nailing the Presentation",
          text: "A 10-slide deck is ideal. Focus on: Problem, Solution, Traction, Market Size, Team, and Business Model.",
          icon: <Upload className="text-brand" size={18} />
        };
      default:
        return {
          title: "Ready to Launch",
          text: "Review your completeness score. Double check traction inputs before final transmission to the committee.",
          icon: <Brain className="text-brand" size={18} />
        };
    }
  }, [step]);

  const nextStep = () => {
    if (step === 1 && (!formData.founderName || !formData.email)) {
      toast.error("Please enter founder details");
      return;
    }
    if (step === 2 && (!formData.startupName || !formData.oneLinePitch)) {
      toast.error("Please fill in startup name and one-line pitch");
      return;
    }
    if (step === 3 && (!formData.problem || !formData.solution)) {
      toast.error("Please provide the core problem and your solution");
      return;
    }
    setStep(s => Math.min(s + 1, 5));
  };
  
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const totalSteps = 5;

  const steps = [
    { title: "Founder", icon: <Briefcase size={16} /> },
    { title: "Startup", icon: <Rocket size={16} /> },
    { title: "Validation", icon: <Lightbulb size={16} /> },
    { title: "Traction", icon: <LineChart size={16} /> },
    { title: "Deck", icon: <Upload size={16} /> }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 5) {
      nextStep();
    } else {
      setSubmitted(true);
      toast.success("Application Submitted Successfully!", {
        description: "Your venture is now registered in the MR.HUB active deal directory."
      });
    }
  };

  return (
    <div className="bg-slate-50/30 min-h-screen pt-20 pb-32 relative overflow-hidden">
      {/* Background soft light leaks */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-[10px] font-black text-brand uppercase tracking-[0.2em] mb-6">
              Ecosystem Venture Application
            </span>
            <h1 className="font-display text-4xl lg:text-7xl tracking-tighter text-ink leading-[0.9]">
              Pitch Your <span className="text-brand">Innovation.</span>
            </h1>
            <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
              Follow our structured 5-step process to package your venture for seed capital matching and fast-track incubation entry.
            </p>
          </motion.div>
        </div>

        {/* Dynamic score header block */}
        <div className="grid lg:grid-cols-[1.8fr_0.9fr] gap-8 items-start">
          
          {/* Main Wizard Form Wrapper */}
          <div className="w-full">
            
            {/* Steps indicator */}
            <div className="mb-12 bg-white rounded-3xl p-6 border border-border">
              <div className="flex items-center justify-between relative max-w-3xl mx-auto">
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-100 -translate-y-1/2 z-0" />
                <motion.div 
                  className="absolute top-1/2 left-0 h-[2px] bg-brand -translate-y-1/2 z-1"
                  initial={{ width: "0%" }}
                  animate={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />

                {steps.map((s, i) => {
                  const active = step >= i + 1;
                  const current = step === i + 1;
                  return (
                    <div key={i} className="relative z-10 flex flex-col items-center gap-2.5">
                      <motion.div
                        animate={{ 
                          scale: current ? 1.15 : 1,
                          backgroundColor: active ? "var(--color-brand)" : "#ffffff",
                          borderColor: active ? "var(--color-brand)" : "var(--color-border)",
                          color: active ? "#ffffff" : "var(--color-muted-foreground)"
                        }}
                        className="h-10 w-10 rounded-xl border flex items-center justify-center transition-all shadow-sm"
                      >
                        {active && step > i + 1 ? <CheckCircle2 size={16} /> : s.icon}
                      </motion.div>
                      <span className={`text-[9px] font-black uppercase tracking-wider hidden sm:block ${active ? "text-brand" : "text-muted-foreground"}`}>
                        {s.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-[3rem] border border-border bg-white p-12 lg:p-20 shadow-xl text-center relative overflow-hidden"
                  >
                    <div className="relative z-10">
                      <div className="h-20 w-20 rounded-2xl bg-brand text-white grid place-items-center mx-auto mb-8 shadow-lg">
                        <CheckCircle2 size={36} />
                      </div>
                      <h2 className="font-display text-4xl text-ink font-bold mb-4">Application Transmitted!</h2>
                      <p className="text-muted-foreground text-lg max-w-md mx-auto mb-10">
                        Your startup is now active in our seed directory database. Our investment matching committee will review the deck and schedule introductory calls.
                      </p>
                      <button 
                        onClick={() => { setStep(1); setSubmitted(false); }}
                        className="px-8 py-4 rounded-xl bg-ink text-white font-bold text-xs uppercase tracking-widest hover:bg-brand transition-all cursor-pointer"
                      >
                        Submit Another Venture
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="rounded-[2.5rem] border border-border bg-white p-8 lg:p-12 shadow-sm"
                  >
                    <form onSubmit={handleSubmit} className="space-y-8">
                      {step === 1 && (
                        <div className="space-y-6">
                          <div className="flex items-center gap-3 text-brand mb-2">
                             <Briefcase size={22} />
                             <h3 className="font-display text-2xl text-ink font-bold">Founder Identity</h3>
                          </div>
                          <div className="grid gap-6 sm:grid-cols-2">
                            <div>
                              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Founder Name</label>
                              <input 
                                placeholder="Jane Doe" 
                                value={formData.founderName}
                                onChange={(e) => updateFormData("founderName", e.target.value)}
                                className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                                required
                              />
                            </div>
                            <div>
                              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Email Address</label>
                              <input 
                                placeholder="jane@startup.com" 
                                type="email" 
                                value={formData.email}
                                onChange={(e) => updateFormData("email", e.target.value)}
                                className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                                required
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {step === 2 && (
                        <div className="space-y-6">
                          <div className="flex items-center gap-3 text-brand mb-2">
                             <Rocket size={22} />
                             <h3 className="font-display text-2xl text-ink font-bold">Venture Essence</h3>
                          </div>
                          <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Startup Name</label>
                            <input 
                              placeholder="Acme AI" 
                              value={formData.startupName}
                              onChange={(e) => updateFormData("startupName", e.target.value)}
                              className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                              required
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">One-line Pitch</label>
                            <input 
                              placeholder="The simplest way to automate university operations…" 
                              value={formData.oneLinePitch}
                              onChange={(e) => updateFormData("oneLinePitch", e.target.value)}
                              className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                              required
                            />
                          </div>
                        </div>
                      )}

                      {step === 3 && (
                        <div className="space-y-6">
                          <div className="flex items-center gap-3 text-brand mb-2">
                             <Lightbulb size={22} />
                             <h3 className="font-display text-2xl text-ink font-bold">Validation & Problem</h3>
                          </div>
                          <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">The Problem</label>
                            <textarea 
                              placeholder="What massive customer pain point are you solving?" 
                              value={formData.problem}
                              onChange={(e) => updateFormData("problem", e.target.value)}
                              className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                              rows={3}
                              required
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">The Solution</label>
                            <textarea 
                              placeholder="How does your platform solve this elegantly and uniquely?" 
                              value={formData.solution}
                              onChange={(e) => updateFormData("solution", e.target.value)}
                              className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                              rows={3}
                              required
                            />
                          </div>
                        </div>
                      )}

                      {step === 4 && (
                        <div className="space-y-6">
                          <div className="flex items-center gap-3 text-brand mb-2">
                             <LineChart size={22} />
                             <h3 className="font-display text-2xl text-ink font-bold">Metrics & Traction</h3>
                          </div>
                          <div className="grid gap-6 sm:grid-cols-2">
                            <div>
                              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Target Funding Ask</label>
                              <input 
                                placeholder="e.g. INR 50L / Open" 
                                value={formData.fundingRequired}
                                onChange={(e) => updateFormData("fundingRequired", e.target.value)}
                                className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                                required
                              />
                            </div>
                            <div>
                              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Category Sectors</label>
                              <select 
                                value={formData.category} 
                                onChange={(e) => updateFormData("category", e.target.value)}
                                className="w-full rounded-xl border border-border px-4 py-3.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-brand"
                              >
                                <option>AI</option>
                                <option>Fintech</option>
                                <option>ClimateTech</option>
                                <option>HealthTech</option>
                                <option>AgriTech</option>
                                <option>EdTech</option>
                                <option>SaaS</option>
                                <option>Other</option>
                              </select>
                            </div>
                          </div>
                          <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 block">Traction & Pilots</label>
                            <textarea 
                              placeholder="Describe your current users, signups, pilot letters, or pipeline numbers..." 
                              value={formData.traction}
                              onChange={(e) => updateFormData("traction", e.target.value)}
                              className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                              rows={3}
                              required
                            />
                          </div>
                        </div>
                      )}

                      {step === 5 && (
                        <div className="space-y-6">
                          <div className="flex items-center gap-3 text-brand mb-2">
                             <Upload size={22} />
                             <h3 className="font-display text-2xl text-ink font-bold">Submit Pitch Materials</h3>
                          </div>
                          <div className="border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center bg-slate-50">
                            <Upload className="mx-auto text-brand mb-4" size={32} />
                            <p className="text-sm font-bold text-ink">Upload Pitch Deck (PDF)</p>
                            <p className="text-xs text-muted-foreground mt-2">Maximum file size: 15MB</p>
                            <div className="mt-6 flex justify-center">
                              <span className="inline-flex items-center gap-2 rounded-xl bg-white border border-border px-4 py-2 text-xs font-bold text-ink cursor-pointer hover:border-brand/40 transition-colors">
                                Select File
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Navigation buttons */}
                      <div className="flex items-center justify-between border-t border-slate-100 pt-8 mt-10">
                        {step > 1 ? (
                          <button
                            type="button"
                            onClick={prevStep}
                            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-muted-foreground hover:text-ink transition-colors cursor-pointer"
                          >
                            <ArrowLeft size={14} /> Back
                          </button>
                        ) : (
                          <div />
                        )}
                        
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 rounded-xl bg-brand text-white px-8 py-3.5 text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all shadow-md cursor-pointer"
                        >
                          {step === 5 ? "Submit Pitch" : "Continue"} <ArrowRight size={14} />
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Upgrade 2 Side Panel: AI Pitch Co-Pilot Widget */}
          <aside className="w-full space-y-6 lg:sticky lg:top-24">
            
            {/* Scorecard Widget */}
            <div className="rounded-[2rem] bg-white border border-border p-6 shadow-sm">
              <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-4">Venture Readiness</h4>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-ink">Completeness Score</span>
                <span className="text-sm font-black text-brand">{completenessScore}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-brand"
                  initial={{ width: "0%" }}
                  animate={{ width: `${completenessScore}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <p className="text-[10px] text-muted-foreground mt-3 leading-relaxed">
                Fill in all details to achieve 100% readiness. Higher scores secure higher priority in matching portfolios.
              </p>
            </div>

            {/* AI Advisor Card */}
            <div className="rounded-[2.5rem] bg-ink text-white p-6 relative overflow-hidden shadow-lg border border-white/5">
              <div className="absolute inset-0 bg-gradient-to-br from-brand/10 to-transparent pointer-events-none" />
              <div className="absolute top-4 right-4 text-brand">
                <Brain className="animate-pulse" size={20} />
              </div>
              
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-brand mb-4">
                  <Sparkles size={11} className="fill-current" /> Copilot Advisor
                </span>
                
                <div className="flex items-start gap-3 mt-2">
                  <div className="h-8 w-8 rounded-lg bg-white/10 grid place-items-center shrink-0">
                    {aiTips.icon}
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-white">{aiTips.title}</h5>
                    <p className="text-xs text-white/60 mt-1.5 leading-relaxed">{aiTips.text}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
