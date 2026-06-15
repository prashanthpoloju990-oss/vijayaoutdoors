import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import heroVideo from "@/assets/hero-bg.mp4";
import campusImg from "@/assets/campus.jpg";
import member1 from "@/assets/malla_reddy.avif";
import member2 from "@/assets/vsk_reddy.jpeg";
import member3 from "@/assets/dean_pic.jpeg";
import member4 from "@/assets/dignatory_1_pic.jpeg";
import member5 from "@/assets/dig_2_pic.jpeg";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Calendar,
  MapPin,
  Briefcase,
  Rocket,
  LineChart,
  Handshake,
} from "lucide-react";
import { ideas, programs, events, mentors, partners, news, testimonials } from "@/lib/site-data";
import { LogoCloud } from "@/components/ui/logo-cloud-3";
import { IdeaCard } from "@/components/site/IdeaCard";
import { CircularTestimonials } from "@/components/ui/circular-testimonials";
import GhostCursor from "@/components/ui/GhostCursor";
import { Meteors } from "@/components/ui/meteors";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import { motion, AnimatePresence } from "framer-motion";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MR.HUB — Malla Reddy University Innovation Hub" },
      { name: "description", content: "The official innovation hub of Malla Reddy University. Programs, mentors, and capital to turn student ideas into funded companies." },
    ],
  }),
  component: Home,
});

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const testimonialImages = [
  "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
];

const investorTestimonials = testimonials.map((testimonial, index) => ({
  quote: testimonial.quote,
  name: testimonial.name,
  designation: testimonial.role,
  src: testimonialImages[index % testimonialImages.length],
}));

const boardMembersData = [
  {
    name: "Dr. Dhanunjaya Chary",
    title: "Dean",
    image: member3,
    bio: "A seasoned innovator and academic dean leading the integration of startup incubation and practical entrepreneurship courses in standard university programs.",
    quote: "Every classroom should be an incubator. We are redesigning the educational paradigm to support innovation from day one.",
    expertise: ["Curriculum integration", "Early-stage mentoring", "Venture operations"],
    email: "dean.innovation@mallareddyuniversity.ac.in",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Dr. VSK Reddy",
    title: "Vice Chancellor",
    image: member2,
    bio: "A highly distinguished academician and leader with 25+ years of research and administrative experience in engineering and technology.",
    quote: "Academic excellence must translate to societal impact. Startups are the vehicle through which research meets reality.",
    expertise: ["Deep technology", "Research translation", "Strategic partnerships"],
    email: "vc@mallareddyuniversity.ac.in",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Dr. Malla Reddy",
    title: "Founder & Chairman",
    image: member1,
    bio: "A legendary visionary leader and philanthropist who pioneered private higher education in Telangana, founding the Malla Reddy Group of Institutions (MRGI) which nurtures over 100,000 students.",
    quote: "True education is not just about gaining knowledge; it is about building the courage to innovate and shape the future.",
    expertise: ["Ecosystem building", "Policy architecture", "Institutional development"],
    email: "chairman@mallareddyuniversity.ac.in",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Sri M. Rajasekhar Reddy",
    title: "Director, MRGI",
    image: member4,
    bio: "An entrepreneurial executive director leading modernization, international collaborations, and digital infrastructure across the Malla Reddy group campuses.",
    quote: "We are building world-class infrastructure. MR.HUB is designed to give student founders the same resources as global accelerators.",
    expertise: ["Infrastructure scaling", "Global initiatives", "Operational execution"],
    email: "director@mallareddyuniversity.ac.in",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Dr. P. Pramod Kumar",
    title: "Dean of Academic Innovation",
    image: member5,
    bio: "A technology transfer expert who acts as the primary bridge between industrial R&D centers and university student cohorts.",
    quote: "Innovation thrives at the intersection of discipline and creativity. We help students find the structured path to product-market fit.",
    expertise: ["Technology commercialization", "IP strategy", "Industrial pilots"],
    email: "pramod.kumar@mallareddyuniversity.ac.in",
    linkedin: "https://linkedin.com",
  },
];

function Home() {
  return (
    <div className="bg-background">
      <Hero />
      <LogoMarquee />
      <Stats />
      <EcosystemActions />
      <BoardMembers />
      <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
          <div className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-4">Founder Feedback</p>
              <h2 className="font-display text-4xl lg:text-6xl tracking-tight text-ink leading-[0.9] font-bold">Wall of Love<span className="text-brand">.</span></h2>
            </div>
            <p className="text-muted-foreground text-sm max-w-md font-semibold">Real words from real university builders and investors thriving at MR.HUB.</p>
          </div>
          <StaggerTestimonials />
        </div>
      </section>
      <ProgramsPreview />
      <NextEventHighlight />
      <LiveIdeas />
      <EventsStrip />
      <MentorsPreview />
      <Investors />
      <Press />
      <FinalCTA />
    </div>
  );
}

const ecosystemActions = [
  {
    title: "FOUNDERS FIRST",
    description: "The ultimate launchpad for student entrepreneurs. Get the tools, the network, and the capital to ship your first product.",
    cta: "Launch your Startup",
    to: "/founders-first",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    icon: Rocket,
  },
  {
    title: "INTERNZ",
    description: "Skip the corporate ladder. Join high-growth university startups as an early hire and build something that matters.",
    cta: "Grab an Internship",
    to: "/internzz",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
    icon: Briefcase,
  },
  {
    title: "INVEST",
    description: "Back the next generation of breakout founders. Access a curated pipeline of vetted student ventures ready for scale.",
    cta: "Deploy Capital",
    to: "/investors",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    icon: LineChart,
  },
] as const;

function EcosystemActions() {
  return (
    <section className="py-20 lg:py-32 bg-ink/[0.02]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div 
            {...fadeInUp}
            className="mb-16"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-brand font-black mb-4">MR.HUB Ecosystem</p>
          <h2 className="font-display text-4xl lg:text-6xl tracking-tight text-ink leading-[0.9]">
            What You Can Do <br /> on MR.HUB<span className="text-brand">.</span>
          </h2>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid gap-8 lg:grid-cols-3"
        >
          {ecosystemActions.map((card) => (
            <motion.div
              key={card.title}
              variants={fadeInUp}
            >
                <Link
                to={card.to}
                className="group relative block overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft transition-all duration-500 hover:shadow-2xl hover:border-brand/40"
                >
                <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    loading="lazy"
                    />
                    <div className="absolute inset-0 bg-ink/20 group-hover:bg-transparent transition-colors duration-500" />
                    <div className="absolute -bottom-6 left-8 grid h-12 w-12 place-items-center rounded-2xl border border-border bg-background shadow-xl text-brand z-10 transition-all duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-white group-hover:rotate-[360deg]">
                    <card.icon size={20} />
                    </div>
                </div>
                <div className="px-8 pb-10 pt-12">
                    <h3 className="font-display text-2xl tracking-tight text-ink group-hover:text-brand transition-colors">
                    {card.title}
                    </h3>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                    {card.description}
                    </p>
                    <div className="mt-8 flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-5 py-2 text-xs font-bold text-ink transition-all duration-500 group-hover:bg-brand group-hover:text-white group-hover:border-brand">
                        {card.cta}
                        </span>
                        <div className="h-10 w-10 rounded-full border border-border flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                            <ArrowUpRight size={18} className="text-brand" />
                        </div>
                    </div>
                </div>
                </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-ink">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-50 scale-105"
        src={heroVideo}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-black text-brand uppercase tracking-[0.3em] mb-8 backdrop-blur-md">
            Malla Reddy University Innovation Hub
          </span>
          <h1 className="font-display text-6xl sm:text-7xl lg:text-[100px] leading-[0.88] tracking-tighter text-white font-bold">
            We Back The Best <br /> Student <span className="text-brand">Founders.</span>
          </h1>
          <p
            className="mt-8 text-2xl lg:text-3xl text-brand/80 leading-tight"
            style={{ fontFamily: "var(--font-signature)" }}
          >
            Where ideas become funded companies.
          </p>
          <div className="mt-10 flex flex-wrap gap-5">
            <Link
              to="/pitch"
              className="inline-flex items-center gap-3 rounded-full bg-brand text-white px-10 py-5 font-bold transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(249,115,22,0.4)] active:scale-95"
            >
              Get Funded <ArrowRight size={20} />
            </Link>
            <Link
              to="/explore"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-10 py-5 font-bold text-white backdrop-blur-md transition-all hover:bg-white/10"
            >
              Explore Startups
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const marqueeLogos = [
  { src: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=320&q=80", alt: "1" },
  { src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=320&q=80", alt: "2" },
  { src: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=320&q=80", alt: "3" },
  { src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=320&q=80", alt: "4" },
  { src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=320&q=80", alt: "5" },
];

function LogoMarquee() {
  return (
    <section className="relative py-16 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="shrink-0 text-center lg:text-left">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-2">Network Strength</p>
                <h3 className="font-display text-2xl text-ink">Trusted by the Leaders.</h3>
            </div>
            <div className="w-full">
                <LogoCloud logos={marqueeLogos} />
            </div>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="py-8 bg-secondary/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap justify-center lg:justify-between items-center gap-10 opacity-40 grayscale transition-all hover:opacity-100 hover:grayscale-0">
          {partners.map((n) => (
            <span key={n} className="font-display text-xs font-bold uppercase tracking-widest text-ink">
              {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {[
          ["240+", "Startups Funded", Rocket],
          ["$84M", "Capital Facilitated", LineChart],
          ["310", "Active Investors", Handshake],
          ["120+", "Elite Mentors", Sparkles],
        ].map(([k, l, Icon], i) => (
          <motion.div 
            key={l}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative group p-6 rounded-3xl bg-card border border-border transition-all hover:border-brand/40"
          >
            <div className="h-10 w-10 rounded-xl bg-brand/5 border border-brand/10 text-brand grid place-items-center mb-4 group-hover:scale-110 group-hover:bg-brand group-hover:text-white transition-all duration-500">
                <Icon size={18} />
            </div>
            <p
              className="text-5xl text-ink tracking-tighter leading-none"
              style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
            >{k}</p>
            <p className="mt-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">{l}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function BoardMembers() {
  const [activeMember, setActiveMember] = useState<typeof boardMembersData[number] | null>(null);

  return (
    <section className="py-24 lg:py-32 overflow-hidden bg-ink relative">
      <div className="absolute inset-0 grain opacity-20 pointer-events-none" />
      {/* Ambient glow */}
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full" style={{ background: "radial-gradient(ellipse, oklch(0.65 0.21 30 / 0.12) 0%, transparent 70%)" }} />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        <motion.div {...fadeInUp} className="text-center mb-20">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-4">Leadership</p>
          <h2 className="font-display text-4xl lg:text-6xl tracking-tight text-white">
            The Board of MR.HUB<span className="text-brand">.</span>
          </h2>
          <p className="mt-4 text-white/40 text-lg max-w-xl mx-auto">The visionaries shaping the future of student innovation in India. Click on any member to view their bio.</p>
        </motion.div>

        {/* Staggered modern grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 auto-rows-auto">
          {boardMembersData.map((member, index) => {
            const isCenter = index === 2;
            const isOdd = index % 2 === 1;
            return (
              <motion.div
                key={member.name}
                onClick={() => setActiveMember(member)}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className={`group relative overflow-hidden cursor-pointer transition-all duration-700 ${
                  isCenter
                    ? "rounded-[2rem] col-span-2 lg:col-span-1 lg:row-span-1 aspect-[3/4] lg:aspect-auto lg:h-[420px] z-10"
                    : `rounded-[1.5rem] aspect-[3/4] lg:aspect-auto ${isOdd ? "lg:h-[360px] lg:mt-8" : "lg:h-[340px]"}`
                }`}
              >
                {/* Image */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div className={`absolute inset-0 transition-all duration-700 ${
                  isCenter
                    ? "bg-gradient-to-t from-ink via-ink/50 to-transparent"
                    : "bg-gradient-to-t from-ink/90 via-ink/30 to-transparent"
                }`} />
                {/* Brand accent line */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-brand to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="absolute bottom-0 inset-x-0 p-6 lg:p-7">
                  {isCenter && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/20 px-3 py-1 text-[9px] font-black text-brand uppercase tracking-[0.2em] mb-3 backdrop-blur-sm w-fit">
                      Chairman
                    </span>
                  )}
                  <p className={`text-[9px] font-black uppercase tracking-[0.2em] mb-1 ${isCenter ? "text-brand" : "text-brand/60 group-hover:text-brand"} transition-colors`}>
                    {member.title}
                  </p>
                  <p className={`font-display text-white group-hover:text-brand transition-colors duration-500 ${isCenter ? "text-xl lg:text-2xl" : "text-base lg:text-lg"}`}>
                    {member.name}
                  </p>
                </div>
                
                {/* Hover glow */}
                <div className="pointer-events-none absolute inset-0 rounded-inherit opacity-0 group-hover:opacity-100 transition-opacity duration-700" 
                  style={{ boxShadow: "inset 0 0 60px oklch(0.65 0.21 30 / 0.15)" }} />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detailed Bio Modal */}
      <AnimatePresence>
        {activeMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveMember(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-xl"
            />

            {/* Modal Content Wrapper */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative w-full max-w-4xl rounded-[2.5rem] border border-white/10 bg-zinc-950 text-white shadow-[0_0_80px_rgba(249,115,22,0.25)] overflow-hidden flex flex-col md:flex-row z-10 max-h-[90vh] md:max-h-[85vh] overflow-y-auto"
            >
              {/* Close button */}
              <button
                onClick={() => setActiveMember(null)}
                className="absolute top-6 right-6 z-20 h-10 w-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center text-white/70 hover:text-white"
              >
                <span className="text-xl font-bold">&times;</span>
              </button>

              {/* Left Column: Image with Gradient Accent */}
              <div className="md:w-2/5 relative min-h-[300px] md:min-h-full">
                <img
                  src={activeMember.image}
                  alt={activeMember.name}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-zinc-950 via-zinc-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/25 px-3 py-1 text-[9px] font-black text-brand uppercase tracking-[0.2em] mb-2 backdrop-blur-sm w-fit">
                    {activeMember.title.includes("Chairman") ? "Chairman" : "Board"}
                  </span>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand/80 mb-1">
                    {activeMember.title}
                  </p>
                  <h3 className="font-display text-2xl lg:text-3xl font-bold leading-tight text-white">
                    {activeMember.name}
                  </h3>
                </div>
              </div>

              {/* Right Column: Bio & Interactive Request */}
              <div className="md:w-3/5 p-8 lg:p-12 flex flex-col justify-between">
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] font-black text-brand uppercase tracking-[0.2em]">Biography</p>
                    <p className="mt-3 text-white/70 text-sm leading-relaxed">
                      {activeMember.bio}
                    </p>
                  </div>

                  {activeMember.quote && (
                    <div className="border-l-2 border-brand/40 pl-4 py-1">
                      <p className="text-brand/80 text-lg leading-snug" style={{ fontFamily: "var(--font-signature)" }}>
                        "{activeMember.quote}"
                      </p>
                    </div>
                  )}

                  {activeMember.expertise && (
                    <div>
                      <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">Key Expertise</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {activeMember.expertise.map((exp) => (
                          <span key={exp} className="px-3 py-1 rounded-md border border-white/5 bg-white/5 text-xs text-white/80">
                            {exp}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Interactive Actions & Socials */}
                <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex gap-3">
                    <a
                      href={`mailto:${activeMember.email}`}
                      onClick={(e) => {
                        e.preventDefault();
                        toast.success("Advisory Email Initiated", {
                          description: `Connecting with ${activeMember.name} via ${activeMember.email}`,
                        });
                      }}
                      className="h-10 w-10 rounded-full border border-white/10 bg-white/5 hover:bg-brand hover:text-white hover:border-brand transition-all flex items-center justify-center text-white/60 hover:text-white"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                      </svg>
                    </a>
                    <a
                      href={activeMember.linkedin}
                      onClick={(e) => {
                        e.preventDefault();
                        toast.success("LinkedIn Redirect", {
                          description: `Opening LinkedIn profile for ${activeMember.name}`,
                        });
                      }}
                      className="h-10 w-10 rounded-full border border-white/10 bg-white/5 hover:bg-brand hover:text-white hover:border-brand transition-all flex items-center justify-center text-white/60 hover:text-white"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </a>
                  </div>

                  <button
                    onClick={() => {
                      toast.success("Advisory Request Sent!", {
                        description: `We've submitted your request to schedule a 1:1 advisory session with ${activeMember.name}.`,
                      });
                      setActiveMember(null);
                    }}
                    className="px-6 py-3 rounded-xl bg-brand text-white font-bold text-xs uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-[0_0_30px_rgba(249,115,22,0.3)] w-full sm:w-auto text-center"
                  >
                    Request 1:1 Session
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

// WallOfLove replaced by StaggerTestimonials

function ProgramsPreview() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16">
          <div className="max-w-2xl">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-4">Cohort Selection</p>
            <h2 className="font-display text-4xl lg:text-6xl tracking-tight text-ink leading-[0.9]">
              Built for Every Stage <br /> of the Journey<span className="text-brand">.</span>
            </h2>
          </div>
          <Link to="/programs" className="group flex items-center gap-3 text-sm font-black uppercase tracking-widest text-ink hover:text-brand transition-colors">
            Full Curriculum <div className="h-10 w-10 rounded-full border border-border grid place-items-center group-hover:border-brand transition-colors"><ArrowRight size={16} /></div>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((p, i) => (
            <motion.div
              key={p.id}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.4 }}
            >
                <Link
                to="/programs"
                className="group block relative rounded-[2rem] border border-border bg-card p-10 h-full hover:border-brand/40 hover:shadow-2xl transition-all"
                >
                <span className="text-4xl font-display text-brand/20 group-hover:text-brand transition-colors">0{i + 1}</span>
                <h3 className="mt-8 font-display text-2xl text-ink">{p.name}</h3>
                <p className="mt-2 text-xs font-bold text-muted-foreground uppercase tracking-tighter">{p.duration} · {p.format}</p>
                <p className="mt-6 text-muted-foreground leading-relaxed">{p.blurb}</p>
                <div className="mt-10 flex items-center justify-between border-t border-border pt-8">
                    <span className="text-xs font-black uppercase tracking-widest text-brand group-hover:translate-x-2 transition-transform block">Learn More</span>
                    <ArrowUpRight size={18} className="text-muted-foreground group-hover:text-brand transition-colors" />
                </div>
                </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NextEventHighlight() {
  return (
    <section className="py-24 lg:py-32 bg-ink text-background relative overflow-hidden">
      <GhostCursor 
        color="#f97316" 
        trailLength={40}
        inertia={0.5}
        bloomStrength={0.2}
      />
      <div className="absolute inset-0 grain opacity-30 pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div {...fadeInUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/50 bg-brand/10 px-4 py-1.5 text-[10px] font-black text-brand uppercase tracking-[0.2em] mb-8">
              Highlight of the Month
            </span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-tighter text-white leading-[0.9]">
              India's Startup <br /> Mega Expo <span className="text-brand">2026.</span>
            </h2>
            <p className="mt-10 text-xl text-white/60 leading-relaxed max-w-xl">
              The premier innovation platform. Witness the official launch of MR.HUB, with the IT Minister's keynote and 100+ startups pitching under one roof.
            </p>
            
            <div className="mt-12 flex flex-wrap gap-8">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 grid place-items-center text-brand">
                  <Calendar size={24} />
                </div>
                <div>
                    <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Date</p>
                    <p className="text-lg font-bold">13 June 2026</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 grid place-items-center text-brand">
                  <MapPin size={24} />
                </div>
                <div>
                    <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Venue</p>
                    <p className="text-lg font-bold">Hyderabad Campus</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 flex flex-wrap gap-5">
              <Link
                to="/events"
                className="px-10 py-5 rounded-full bg-brand text-white font-bold hover:scale-105 transition-all shadow-[0_0_40px_rgba(249,115,22,0.4)]"
              >
                Register Now
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-10 rounded-full bg-brand/20 blur-[100px] opacity-50" />
            <div className="relative rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-2xl p-10 shadow-2xl">
              <h3 className="font-display text-3xl text-white mb-10">Agenda Spotlight</h3>
              <div className="space-y-10">
                {[
                  { time: "12:35 PM", title: "Chief Guest Keynote", speaker: "Shri. D. Sridhar Babu" },
                  { time: "01:35 PM", title: "Official Launch", speaker: "MR.HUB Platform Reveal" },
                  { time: "01:55 PM", title: "Main Pitch Event", speaker: "Top 20 Cohort Teams" },
                ].map((item, i) => (
                    <div key={i} className="flex gap-8 group">
                        <span className="text-brand font-black text-sm w-20 shrink-0">{item.time}</span>
                        <div className="border-l border-white/10 pl-8 pb-2">
                            <h4 className="text-white font-bold text-lg group-hover:text-brand transition-colors">{item.title}</h4>
                            <p className="text-white/40 text-sm mt-1">{item.speaker}</p>
                        </div>
                    </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LiveIdeas() {
  return (
    <section className="py-24 lg:py-32 bg-ink/[0.02]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16">
          <div className="max-w-2xl">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-4">Active Pipeline</p>
            <h2 className="font-display text-4xl lg:text-6xl tracking-tight text-ink leading-[0.9]">
              Raising on <br /> MR.HUB Now<span className="text-brand">.</span>
            </h2>
          </div>
          <Link to="/explore" className="group flex items-center gap-3 text-sm font-black uppercase tracking-widest text-ink hover:text-brand transition-colors">
            All Live Deals <div className="h-10 w-10 rounded-full border border-border grid place-items-center group-hover:border-brand transition-colors"><ArrowRight size={16} /></div>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {ideas.slice(0, 6).map((i) => (
            <IdeaCard key={i.id} idea={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EventsStrip() {
  const upcoming = events.slice(0, 3);
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-4">Live Activity</p>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight text-ink">
            Events Worth <br /> Showing Up To.
          </h2>
          <p className="mt-8 text-muted-foreground text-lg leading-relaxed">
            Pitch nights, demo days, AMAs and founder dinners — every week, online and IRL.
          </p>
          <Link to="/events" className="mt-10 inline-flex items-center gap-4 group">
            <span className="text-sm font-black uppercase tracking-widest text-ink group-hover:text-brand transition-colors">See full calendar</span>
            <div className="h-12 w-12 rounded-full bg-ink text-white flex items-center justify-center transition-all group-hover:bg-brand group-hover:scale-110">
                <ArrowRight size={18} />
            </div>
          </Link>
        </div>
        <div className="lg:col-span-7">
          <div className="space-y-4">
            {upcoming.map((e, i) => {
              const fmtLow = e.format.toLowerCase();
              const badge = fmtLow.includes("virtual") || fmtLow.includes("online")
                ? "bg-blue-500/10 text-blue-500 border-blue-500/20"
                : fmtLow.includes("hybrid")
                ? "bg-purple-500/10 text-purple-500 border-purple-500/20"
                : fmtLow.includes("invite")
                ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
              return (
                <Link
                  key={e.id}
                  to="/events"
                  className="block cursor-pointer"
                >
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group relative overflow-hidden flex items-center justify-between gap-6 p-6 rounded-3xl border border-border bg-card hover:border-foreground/20 transition-all duration-300 hover:shadow-elev"
                  >
                    {/* inner hover glow */}
                    <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: "radial-gradient(circle at 20% 50%, oklch(0.18 0.01 260 / 0.04), transparent 60%)" }} />
                    {/* Date block */}
                    <div className="flex flex-col items-center justify-center h-16 w-16 rounded-2xl bg-ink text-white group-hover:bg-brand transition-colors duration-500 shrink-0">
                      <span className="text-[9px] font-black uppercase tracking-wider opacity-60">{e.date.split(" ")[0]}</span>
                      <span className="text-2xl font-black leading-none">{e.date.split(" ")[1]?.replace(",", "") || ""}</span>
                    </div>
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${badge}`}>{e.format}</span>
                      </div>
                      <h4 className="font-display text-xl text-ink group-hover:text-brand transition-colors truncate">{e.title}</h4>
                      <p className="flex items-center gap-1 text-xs text-muted-foreground mt-1"><MapPin size={11} /> {e.city}</p>
                    </div>
                    {/* Register */}
                    <div className="shrink-0 hidden sm:block">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-bold group-hover:bg-ink group-hover:text-white group-hover:border-ink transition-all duration-300">
                        Register <ArrowRight size={11} />
                      </span>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


function MentorsPreview() {
  return (
    <section className="py-24 lg:py-32 bg-ink/[0.01]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-5 order-2 lg:order-1 relative">
          <div className="absolute -inset-4 rounded-2xl bg-brand/10 blur-xl opacity-50" />
          <img
            src={campusImg}
            alt="Campus"
            className="relative w-full h-auto rounded-[2rem] border border-border shadow-2xl"
          />
        </div>
        <div className="lg:col-span-7 order-1 lg:order-2">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-4">Mentor Network</p>
          <h2 className="font-display text-4xl lg:text-6xl tracking-tight text-ink leading-[0.9]">
            120+ Operators <br /> on Speed-Dial<span className="text-brand">.</span>
          </h2>
          <p className="mt-8 text-muted-foreground text-lg leading-relaxed max-w-xl">
            Founders in our programs get unlimited 1:1 access to the people who already built what you're building.
          </p>
          <div className="mt-10 flex -space-x-3">
            {mentors.slice(0, 6).map((m) => (
              <div
                key={m.id}
                className="h-14 w-14 rounded-full border-4 border-background grid place-items-center font-display text-sm text-white shadow-xl"
                style={{ background: m.tone }}
              >
                {m.initials}
              </div>
            ))}
            <div className="h-14 w-14 rounded-full border-4 border-background bg-secondary grid place-items-center text-xs font-black text-ink shadow-xl">
              +114
            </div>
          </div>
          <Link to="/mentors" className="mt-10 inline-flex items-center gap-3 text-sm font-black uppercase tracking-widest text-ink hover:text-brand transition-colors">
            Meet the Network <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Investors() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-20 items-center">
        <div className="lg:col-span-5">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-4">For Capital Partners</p>
          <h2 className="font-display text-4xl lg:text-6xl tracking-tight text-ink leading-[0.9]">
            Access the Hub's <br /> Alpha Pipeline<span className="text-brand">.</span>
          </h2>
          <p className="mt-8 text-muted-foreground text-lg leading-relaxed">
            Curated deal flow, structured data rooms, and direct lines to the most promising student founders in the country.
          </p>
          <Link
            to="/investors"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-ink text-white px-8 py-4 font-bold transition-all hover:scale-105 shadow-xl"
          >
            Apply as Investor <ArrowRight size={18} />
          </Link>
        </div>
        <div className="lg:col-span-7 relative">
          <CircularTestimonials
            testimonials={investorTestimonials}
            autoplay={true}
            colors={{
              name: "var(--color-ink)",
              designation: "var(--color-brand)",
              testimony: "var(--color-muted-foreground)",
              arrowBackground: "var(--color-secondary)",
              arrowForeground: "var(--color-ink)",
              arrowHoverBackground: "var(--color-brand)",
            }}
          />
        </div>
      </div>
    </section>
  );
}

function Press() {
  return (
    <section className="py-24 lg:py-32 bg-ink/[0.01]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex items-end justify-between gap-10 mb-16">
          <h2 className="font-display text-4xl text-ink">In The Press<span className="text-brand">.</span></h2>
          <Link to="/about" className="text-sm font-black uppercase tracking-widest text-ink hover:text-brand transition-colors">Archive</Link>
        </div>
        <div className="space-y-4">
          {news.map((n, i) => (
            <motion.div 
                key={n.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group py-6 lg:py-8 grid grid-cols-12 gap-8 items-center border-b border-border last:border-0 hover:bg-white transition-colors px-6 -mx-6 rounded-2xl"
            >
              <p className="col-span-12 lg:col-span-2 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">{n.source}</p>
              <p className="col-span-12 lg:col-span-8 font-display text-xl lg:text-2xl text-ink group-hover:text-brand transition-colors">{n.title}</p>
              <p className="col-span-12 lg:col-span-2 text-sm text-muted-foreground lg:text-right font-medium">{n.date}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-24 lg:py-36">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-ink border border-white/10 px-10 py-20 lg:py-28 text-center">
          {/* Meteor effect */}
          <Meteors number={24} />
          {/* Glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full"
            style={{ background: "radial-gradient(ellipse, oklch(0.65 0.21 30 / 0.25) 0%, transparent 70%)" }}
          />
          <div className="relative z-10">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-6">Limited Cohort Slots</p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-tighter text-white leading-[0.9] mb-6">
              Build the Future<span className="text-brand">.</span>
            </h2>
            <p
              className="text-2xl text-white/50 mb-10"
              style={{ fontFamily: "var(--font-signature)" }}
            >
              The boldest ideas start here.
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
  );
}


