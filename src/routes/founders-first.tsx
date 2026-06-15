import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Rocket,
  Target,
  Users,
  Lightbulb,
  Zap,
  Award,
  CheckCircle2,
  BookOpen,
  Handshake,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { Meteors } from "@/components/ui/meteors";
import campusImg from "@/assets/campus.jpg";
import heroBg from "@/assets/student_founders_lab.png";

export const Route = createFileRoute("/founders-first")({
  head: () => ({
    meta: [
      { title: "Founders First — MR.HUB" },
      {
        name: "description",
        content:
          "The ultimate launchpad for student entrepreneurs. Get the tools, the network, and the capital to ship your first product.",
      },
    ],
  }),
  component: FoundersFirstPage,
});

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

const cohortBenefits = [
  {
    icon: BookOpen,
    title: "Structured Curriculum",
    body: "12-week intensive program covering product-market fit, business models, go-to-market strategy, and pitch craft.",
  },
  {
    icon: Handshake,
    title: "Mentor Matching",
    body: "Get paired with domain-specific mentors who've built and scaled companies in your exact space.",
  },
  {
    icon: Target,
    title: "Investor Access",
    body: "Curated introductions to 40+ angel investors and VCs actively deploying capital into early-stage startups.",
  },
  {
    icon: Zap,
    title: "Campus Resources",
    body: "Dedicated co-working space, lab access, prototyping tools, and cloud credits worth ₹10L+.",
  },
  {
    icon: Award,
    title: "Demo Day",
    body: "Pitch to 200+ investors, corporates, and media at the flagship demo day event on campus.",
  },
  {
    icon: TrendingUp,
    title: "Post-Program Support",
    body: "Lifetime access to the alumni network, follow-on capital opportunities, and ongoing mentorship.",
  },
];

const successStories = [
  {
    name: "Loomline",
    founder: "Priya Natarajan",
    batch: "S26",
    metric: "$420K ARR",
    blurb:
      "AI copilot that turns sales calls into closed deals. Went from idea to seed round in 19 days through MR.HUB.",
  },
  {
    name: "Harvest OS",
    founder: "Daniel Okafor",
    batch: "S26",
    metric: "1,800 farms",
    blurb:
      "Operating system for small organic farms across India. Launched pilot across Telangana with 92% monthly retention.",
  },
  {
    name: "Pocket Clinic",
    founder: "Arjun Mehta",
    batch: "W25",
    metric: "26K consults",
    blurb:
      "Affordable telehealth for tier-3 cities. Raised $650K in 14 days through the MR.HUB investor network.",
  },
];

const timeline = [
  {
    week: "Week 1–2",
    title: "Ideation & Validation",
    desc: "Validate your problem, identify target users, and craft your initial hypothesis.",
  },
  {
    week: "Week 3–4",
    title: "Product Development",
    desc: "Build your MVP with mentorship support. Access labs, cloud credits, and prototyping tools.",
  },
  {
    week: "Week 5–8",
    title: "Market Entry",
    desc: "Launch to early adopters, iterate based on feedback, and establish product-market fit.",
  },
  {
    week: "Week 9–10",
    title: "Growth & Traction",
    desc: "Scale your user base, refine your business model, and prepare key metrics for investors.",
  },
  {
    week: "Week 11–12",
    title: "Pitch & Demo Day",
    desc: "Perfect your pitch deck, practice with mentors, and present at the flagship demo day.",
  },
];

function FoundersFirstPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Cinematic Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-ink">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src={heroBg}
            alt="Founders First background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
        </div>
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-brand/30 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand/20 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-black text-brand uppercase tracking-[0.3em] mb-8">
              <Rocket size={12} /> Founders First Program
            </span>
            <h1 className="font-display text-5xl lg:text-[100px] leading-[0.85] tracking-tighter text-white font-bold">
              Launch Your <br />
              Startup <span className="text-brand">Here.</span>
            </h1>
            <p className="mt-10 text-xl lg:text-2xl text-white/60 max-w-2xl leading-relaxed">
              The ultimate launchpad for student entrepreneurs. Get the tools,
              the network, and the capital to ship your first product and build
              something that matters.
            </p>
            <div className="mt-12 flex flex-wrap gap-5">
              <Link
                to="/pitch"
                className="px-10 py-5 rounded-full bg-brand text-white font-bold text-lg hover:scale-105 transition-all shadow-[0_0_40px_rgba(249,115,22,0.4)]"
              >
                Apply Now <ArrowRight size={20} className="inline ml-2" />
              </Link>
              <Link
                to="/programs"
                className="px-10 py-5 rounded-full border border-white/20 bg-white/5 text-white font-bold text-lg backdrop-blur-md hover:bg-white/10 transition-all"
              >
                View Programs
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { label: "Startups Launched", value: "240+", icon: Rocket },
            { label: "Capital Facilitated", value: "$84M", icon: TrendingUp },
            { label: "Success Rate", value: "71%", icon: Target },
            { label: "Active Mentors", value: "120+", icon: Users },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-3xl bg-card border border-border transition-all hover:border-brand/40"
            >
              <div className="h-10 w-10 rounded-xl bg-brand/5 border border-brand/10 text-brand grid place-items-center mb-4 group-hover:scale-110 group-hover:bg-brand group-hover:text-white transition-all duration-500">
                <stat.icon size={18} />
              </div>
              <p
                className="text-4xl text-ink tracking-tighter leading-none"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                }}
              >
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* What You Get */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div {...fadeInUp} className="mb-20">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-4">
              Program Benefits
            </p>
            <h2 className="font-display text-4xl lg:text-6xl tracking-tight text-ink leading-[0.9]">
              Everything You Need <br /> to Ship
              <span className="text-brand">.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cohortBenefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group p-10 rounded-[2rem] border border-border bg-card hover:border-brand/40 hover:shadow-2xl transition-all duration-500"
              >
                <div className="h-14 w-14 rounded-2xl bg-brand/10 border border-brand/20 text-brand grid place-items-center mb-8 group-hover:bg-brand group-hover:text-white group-hover:scale-110 transition-all duration-500">
                  <benefit.icon size={24} />
                </div>
                <h3 className="font-display text-2xl text-ink mb-4 group-hover:text-brand transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — Timeline */}
      <section className="py-24 lg:py-32 bg-ink text-white relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
          <motion.div {...fadeInUp} className="text-center mb-24">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-4">
              The Journey
            </p>
            <h2 className="font-display text-4xl lg:text-6xl tracking-tight leading-[0.9]">
              12 Weeks to
              <br />
              Liftoff<span className="text-brand">.</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-white/10" />

            <div className="space-y-16">
              {timeline.map((step, i) => (
                <motion.div
                  key={step.week}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className={`relative flex items-start gap-8 ${
                    i % 2 === 0
                      ? "lg:flex-row"
                      : "lg:flex-row-reverse lg:text-right"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-8 lg:left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-brand shadow-[0_0_20px_rgba(249,115,22,0.6)] z-10" />

                  <div
                    className={`pl-20 lg:pl-0 lg:w-1/2 ${
                      i % 2 === 0
                        ? "lg:pr-20"
                        : "lg:pl-20"
                    }`}
                  >
                    <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-[10px] font-black text-brand uppercase tracking-[0.2em] mb-4">
                      {step.week}
                    </span>
                    <h3 className="font-display text-2xl lg:text-3xl text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-white/50 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            {...fadeInUp}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20"
          >
            <div className="max-w-2xl">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-4">
                Alumni Spotlight
              </p>
              <h2 className="font-display text-4xl lg:text-6xl tracking-tight text-ink leading-[0.9]">
                Built at MR.HUB
                <span className="text-brand">.</span>
              </h2>
            </div>
            <Link
              to="/explore"
              className="group flex items-center gap-3 text-sm font-black uppercase tracking-widest text-ink hover:text-brand transition-colors"
            >
              See All Alumni{" "}
              <div className="h-10 w-10 rounded-full border border-border grid place-items-center group-hover:border-brand transition-colors">
                <ArrowRight size={16} />
              </div>
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, i) => (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-[2.5rem] border border-border bg-card p-10 hover:border-brand/40 hover:shadow-2xl transition-all"
              >
                <div className="flex items-center gap-3 mb-8">
                  <span className="px-3 py-1 rounded-full bg-brand/10 text-brand text-[10px] font-black uppercase tracking-widest">
                    Batch {story.batch}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-secondary text-ink text-[10px] font-black uppercase tracking-widest">
                    {story.metric}
                  </span>
                </div>
                <h3 className="font-display text-3xl text-ink mb-2 group-hover:text-brand transition-colors">
                  {story.name}
                </h3>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mb-6">
                  Founded by {story.founder}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {story.blurb}
                </p>
                <div className="flex items-center justify-between pt-8 border-t border-border">
                  <Link
                    to="/explore"
                    className="text-xs font-black uppercase tracking-widest text-brand group-hover:translate-x-2 transition-transform"
                  >
                    View Profile
                  </Link>
                  <div className="h-10 w-10 rounded-full bg-ink text-white grid place-items-center transition-all group-hover:bg-brand group-hover:scale-110">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Image + Eligibility */}
      <section className="py-24 lg:py-32 bg-ink/[0.02]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div {...fadeInUp}>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-4">
              Who Should Apply
            </p>
            <h2 className="font-display text-4xl lg:text-5xl tracking-tight text-ink leading-[0.9] mb-8">
              Built for Bold
              <br />
              Student Founders<span className="text-brand">.</span>
            </h2>
            <ul className="space-y-4">
              {[
                "Currently enrolled at Malla Reddy University (any year)",
                "Have a startup idea or early-stage product",
                "Willing to commit 20+ hours/week to your venture",
                "Passionate about solving real problems at scale",
                "Open to feedback, iteration, and mentorship",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 text-brand shrink-0"
                  />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/pitch"
                className="inline-flex items-center gap-2 rounded-full bg-brand text-white px-8 py-4 font-bold hover:scale-105 transition-all shadow-lg"
              >
                Apply for Next Cohort <ArrowRight size={16} />
              </Link>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 font-bold hover:bg-secondary transition-colors"
              >
                View All Programs
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-2xl bg-brand/10 blur-xl opacity-50" />
            <img
              src={campusImg}
              alt="MR.HUB Campus"
              className="relative w-full h-auto rounded-[2rem] border border-border shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 lg:py-36">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="relative overflow-hidden rounded-3xl bg-ink border border-white/10 px-10 py-20 lg:py-28 text-center">
            <Meteors number={24} />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse, oklch(0.65 0.21 30 / 0.25) 0%, transparent 70%)",
              }}
            />
            <div className="relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-6">
                Next Cohort Opening Soon
              </p>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-tighter text-white leading-[0.9] mb-6">
                Your Startup Starts
                <span className="text-brand">.</span>
                <br />
                Here<span className="text-brand">.</span>
              </h2>
              <p
                className="text-2xl text-white/50 mb-10"
                style={{ fontFamily: "var(--font-signature)" }}
              >
                From dorm room to boardroom.
              </p>
              <div className="flex flex-wrap justify-center gap-5">
                <Link
                  to="/pitch"
                  className="px-10 py-5 rounded-full bg-brand text-white font-bold text-base hover:scale-105 transition-all shadow-[0_0_40px_rgba(249,115,22,0.5)]"
                >
                  Apply for Funding
                </Link>
                <Link
                  to="/contact"
                  className="px-10 py-5 rounded-full border border-white/20 text-white font-bold text-base hover:bg-white/10 transition-all"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
