import { createFileRoute, Link } from "@tanstack/react-router";
import { programs, mentors } from "@/lib/site-data";
import { ArrowRight, CheckCircle2, Calendar, MapPin, Clock, Brain, Sparkles, Compass, Check, HelpCircle } from "lucide-react";
import campusImg from "@/assets/campus.jpg";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programs & Mentors — MR.HUB" },
      { name: "description", content: "Launchpad, Scale and DeepTech Residency — MR.HUB programs that take founders from first prototype to funded company. Meet 120+ mentors across product, growth, fundraising and engineering." },
      { property: "og:title", content: "Programs & Mentors — MR.HUB" },
      { property: "og:description", content: "Three programs, one goal: build companies that ship — backed by operators who did it before you." },
    ],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  // Cohort Matcher State
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState<boolean>(false);

  const questions = [
    {
      id: 1,
      question: "What is the current stage of your venture?",
      options: [
        { label: "Idea Stage", desc: "Just sketching concepts or writing the first codebase", val: "A" },
        { label: "Prototype / MVP", desc: "Working software built and ready for peer testing", val: "B" },
        { label: "Early Traction", desc: "Active users or pilot client agreements secured", val: "C" }
      ]
    },
    {
      id: 2,
      question: "What is your primary operational roadblock?",
      options: [
        { label: "Validation & Design", desc: "Need structural feedback on customer demand & mockups", val: "A" },
        { label: "Infrastructure & Tech", desc: "Need compute grants, cloud space, or IP support", val: "B" },
        { label: "Capital & Scale", desc: "Need syndication, angel checks, and institutional intros", val: "C" }
      ]
    },
    {
      id: 3,
      question: "What is your target funding goal this year?",
      options: [
        { label: "Bootstrap Phase", desc: "Self-funded, focusing purely on organic campus growth", val: "A" },
        { label: "INR 10L - 50L Round", desc: "Targeting early pre-seed capital for hiring builders", val: "B" },
        { label: "INR 50L+ Seed", desc: "Ready to scale scaling operations and raise institutional capital", val: "C" }
      ]
    }
  ];

  const handleAnswerSelect = (val: string) => {
    const updatedAnswers = [...answers, val];
    setAnswers(updatedAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetMatcher = () => {
    setCurrentStep(0);
    setAnswers([]);
    setShowResult(false);
  };

  const matchedProgram = useMemo(() => {
    if (!showResult || answers.length < 3) return null;
    
    // Simple classification logic
    const countA = answers.filter(x => x === "A").length;
    const countB = answers.filter(x => x === "B").length;
    const countC = answers.filter(x => x === "C").length;

    if (countC >= 2) {
      return {
        name: "Scale Cohort",
        match: 98,
        desc: "Best suited for ventures with active traction and a clear funding strategy.",
        targetId: "scale"
      };
    } else if (countB >= 2) {
      return {
        name: "DeepTech Residency",
        match: 95,
        desc: "Perfect for builders focusing on compute-heavy products, custom algorithms, and infrastructure.",
        targetId: "deeptech"
      };
    } else {
      return {
        name: "Launchpad Cohort",
        match: 99,
        desc: "Tailormade to structure your product validation, assemble early co-founders, and pitch first.",
        targetId: "launchpad"
      };
    }
  }, [showResult, answers]);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-widest text-brand font-medium">Programs & Mentors</p>
            <h1 className="mt-3 font-display text-5xl lg:text-6xl tracking-tight">
              Three programs.<br />One outcome: a real company.
            </h1>
            <p className="mt-6 max-w-xl text-muted-foreground text-lg leading-relaxed">
              Whether you're sketching on a napkin or scaling Series A — there's
              a cohort designed for where you are, backed by operators who built
              it before you.
            </p>
          </div>
          <div className="lg:col-span-5">
            <img
              src={campusImg}
              alt="MR.HUB campus interior"
              loading="lazy"
              width={1280}
              height={900}
              className="w-full h-auto rounded-lg border border-border"
            />
          </div>
        </div>
      </section>

      {/* ── Interactive Cohort Diagnostic Matcher ─────────────── */}
      <section className="py-12 bg-slate-50/35">
        <div className="mx-auto max-w-4xl px-6">
          <div className="bg-white rounded-3xl border border-border shadow-lg p-8 lg:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 pointer-events-none opacity-20">
              <div className="w-[300px] h-[300px] bg-brand/20 rounded-full blur-[80px]" />
            </div>

            <div className="flex items-center gap-3 mb-6">
              <span className="p-2.5 rounded-2xl bg-brand/5 border border-brand/10 text-brand">
                <Brain size={22} />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-ink">Ecosystem Cohort Diagnostics</h3>
                <p className="text-xs text-muted-foreground font-semibold">Not sure which cohort fits your current traction? Take a 30-second assessment.</p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex justify-between items-center text-xs font-bold text-muted-foreground">
                    <span className="uppercase tracking-wider">Step {currentStep + 1} of {questions.length}</span>
                    <span>{Math.round(((currentStep) / questions.length) * 100)}% Complete</span>
                  </div>
                  
                  {/* Progress Line */}
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand transition-all duration-300" 
                      style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                    />
                  </div>

                  <h4 className="font-display text-lg lg:text-xl font-bold text-ink">{questions[currentStep].question}</h4>

                  <div className="grid gap-3">
                    {questions[currentStep].options.map((option, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleAnswerSelect(option.val)}
                        className="flex flex-col text-left p-4 rounded-2xl border border-slate-200 hover:border-brand hover:bg-brand/5 transition-all duration-200 cursor-pointer bg-white"
                      >
                        <span className="font-bold text-sm text-ink">{option.label}</span>
                        <span className="text-xs text-muted-foreground mt-1 font-semibold">{option.desc}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-4"
                >
                  <div className="inline-flex h-16 w-16 rounded-full bg-emerald-50 text-emerald-600 items-center justify-center border border-emerald-100 mb-2">
                    <Sparkles className="h-8 w-8" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand/5 border border-brand/10 text-brand uppercase tracking-wider mb-2">
                      Compatibility: {matchedProgram?.match}%
                    </span>
                    <h4 className="font-display text-3xl font-bold text-ink">We recommend: {matchedProgram?.name}</h4>
                    <p className="text-sm text-muted-foreground max-w-lg mx-auto mt-3 font-medium leading-relaxed">
                      {matchedProgram?.desc} Launching with our specialized advisory framework will maximize your early peer upvotes and traction metrics.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 justify-center pt-4">
                    <button
                      type="button"
                      onClick={resetMatcher}
                      className="px-6 py-3 rounded-xl border border-slate-200 hover:border-slate-300 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer bg-white"
                    >
                      Retake Assessment
                    </button>
                    <Link
                      to="/pitch"
                      className="px-6 py-3 rounded-xl bg-brand hover:brightness-105 font-bold text-xs uppercase tracking-wider text-white transition-all shadow-md inline-flex items-center gap-2"
                    >
                      Apply Now <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── Programs ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs uppercase tracking-widest text-brand font-medium mb-2">Our Programs</p>
          <h2 className="font-display text-3xl lg:text-4xl tracking-tight mb-10">Pick your cohort</h2>
          <div className="space-y-6">
            {programs.map((p, i) => (
              <article
                key={p.id}
                className="grid lg:grid-cols-12 gap-8 rounded-lg border border-border bg-card p-8 lg:p-10"
              >
                <div className="lg:col-span-4">
                  <p className="text-xs text-muted-foreground">0{i + 1} / Program</p>
                  <h3 className="mt-2 font-display text-3xl lg:text-4xl">{p.name}</h3>
                  <div className="mt-5 space-y-2 text-sm text-muted-foreground">
                    <p className="inline-flex items-center gap-2"><Clock size={14} /> {p.duration}</p>
                    <p className="inline-flex items-center gap-2"><MapPin size={14} /> {p.format}</p>
                    <p className="inline-flex items-center gap-2"><Calendar size={14} /> {p.next}</p>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-foreground/80 leading-relaxed">{p.blurb}</p>
                  <ul className="mt-6 space-y-2.5">
                    {p.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 size={15} className="mt-0.5 text-brand shrink-0" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-3 flex lg:items-end lg:justify-end">
                  <Link
                    to="/pitch"
                    className="inline-flex items-center gap-2 rounded-md bg-foreground text-background px-5 py-3 text-sm hover:opacity-90 font-bold"
                  >
                    Apply now <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mentors ──────────────────────────────────────────── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs uppercase tracking-widest text-brand font-medium mb-2">Mentor Network</p>
          <h2 className="font-display text-3xl lg:text-4xl tracking-tight mb-3">
            Operators who built it before you.
          </h2>
          <p className="mb-10 max-w-xl text-muted-foreground text-lg">
            120+ mentors across product, growth, fundraising and engineering.
            Founders in our programs get unlimited 1:1 access.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {mentors.map((m) => (
              <article key={m.id} className="group rounded-lg border border-border bg-card p-6 hover:border-foreground/30 transition-colors">
                <div className="flex items-center gap-4">
                  <span
                    className="h-14 w-14 rounded-full grid place-items-center font-display text-lg text-background shrink-0"
                    style={{ background: m.tone }}
                  >
                    {m.initials}
                  </span>
                  <div>
                    <h3 className="font-display text-lg leading-tight">{m.name}</h3>
                    <p className="text-xs text-muted-foreground">{m.role}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm text-foreground/80 leading-relaxed">{m.bio}</p>
                <p className="mt-4 text-xs text-muted-foreground border-t border-border pt-4">
                  <span className="text-foreground font-medium">Helps with:</span> {m.expertise}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}