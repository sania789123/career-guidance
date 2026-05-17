import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Star,
  Zap,
  Shield,
  Target,
  TrendingUp,
  BookOpen,
  GraduationCap,
  Users,
  CheckCircle,
  Play,
  Award,
  Lightbulb,
  Map,
  MessageCircle,
} from "lucide-react";
import Chatbot from "../components/Chatbot";
import { careers, streams } from "../data/careers";

// ── Animation variants ──────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

// ── Problems students face ──────────────────────────────────────
const problems = [
  { icon: "😕", text: "Confused about which stream to choose after 10th?" },
  { icon: "😰", text: "Worried about which career suits your personality?" },
  { icon: "💸", text: "Unsure about future salary and job opportunities?" },
  { icon: "📚", text: "Don't know which entrance exam to prepare for?" },
  { icon: "🏫", text: "Lost about which colleges to target?" },
  { icon: "👨‍👩‍👧", text: "Parents pressuring you without proper guidance?" },
];

// ── Core features ───────────────────────────────────────────────
const features = [
  {
    icon: Brain,
    title: "AI Aptitude Quiz",
    desc: "10 smart questions that analyse your interests, strengths, and personality to recommend the perfect stream.",
    color: "#6366f1",
    bg: "rgba(99,102,241,0.1)",
  },
  {
    icon: Target,
    title: "Stream Recommendation",
    desc: "Get personalised MPC, BiPC, MEC, or HEC recommendations based on your quiz results with match percentages.",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.1)",
  },
  {
    icon: TrendingUp,
    title: "Career Roadmaps",
    desc: "Step-by-step roadmaps from 10th grade to your dream job — with exams, colleges, skills, and timelines.",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.1)",
  },
  {
    icon: Zap,
    title: "Skill Gap Analysis",
    desc: "See exactly which skills you have and which ones you need to develop for your chosen career path.",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
  },
  {
    icon: Shield,
    title: "Career Comparison",
    desc: "Compare two careers side by side — salary, difficulty, growth, work-life balance, and future scope.",
    color: "#10b981",
    bg: "rgba(16,185,129,0.1)",
  },
  {
    icon: GraduationCap,
    title: "Scholarship Finder",
    desc: "Discover government and private scholarships you're eligible for — with deadlines and application steps.",
    color: "#f43f5e",
    bg: "rgba(244,63,94,0.1)",
  },
  {
    icon: MessageCircle,
    title: "AI Career Chatbot",
    desc: "Ask any career question 24/7 and get instant, personalised answers from our Gemini-powered AI counsellor.",
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.1)",
  },
  {
    icon: Map,
    title: "Visual Roadmaps",
    desc: "Beautiful timeline-based roadmaps that show your complete journey from today to your dream career.",
    color: "#ec4899",
    bg: "rgba(236,72,153,0.1)",
  },
];

// ── How it works ────────────────────────────────────────────────
const steps = [
  {
    step: "01",
    title: "Create Your Profile",
    desc: "Sign up in seconds. Tell us your class, interests, and what matters most in your career.",
    icon: Users,
  },
  {
    step: "02",
    title: "Take the AI Quiz",
    desc: "Answer 10 smart questions about your interests, strengths, and dreams.",
    icon: Brain,
  },
  {
    step: "03",
    title: "Get Your Stream",
    desc: "Receive your personalised stream recommendation with detailed career matches.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Explore & Plan",
    desc: "Deep dive into careers, view roadmaps, compare options, and find scholarships.",
    icon: Map,
  },
];

// ── Success stories ─────────────────────────────────────────────
const stories = [
  {
    name: "Arjun Sharma",
    location: "Hyderabad, Telangana",
    stream: "MPC → Software Engineer",
    story: "I was completely confused between MPC and BiPC. The quiz showed I was 89% suited for MPC. Now I'm preparing for JEE with full confidence!",
    avatar: "AS",
    color: "#6366f1",
    rating: 5,
  },
  {
    name: "Priya Reddy",
    location: "Vijayawada, AP",
    stream: "BiPC → MBBS Student",
    story: "CareerPath AI confirmed what my heart already felt — medicine is my calling. The NEET roadmap was incredibly detailed and helpful.",
    avatar: "PR",
    color: "#10b981",
    rating: 5,
  },
  {
    name: "Rohit Gupta",
    location: "Delhi",
    stream: "MEC → CA Foundation",
    story: "I never knew CA was such a powerful career. The salary data and roadmap convinced me. I cleared CA Foundation in my first attempt!",
    avatar: "RG",
    color: "#f59e0b",
    rating: 5,
  },
  {
    name: "Ananya Iyer",
    location: "Chennai, Tamil Nadu",
    stream: "HEC → UPSC Aspirant",
    story: "The platform explained the UPSC journey so clearly. My parents were against it but the career comparison feature convinced them!",
    avatar: "AI",
    color: "#a855f7",
    rating: 5,
  },
];

// ── Resume / Portfolio / LinkedIn tips ─────────────────────────
const tipSections = [
  {
    id: "resume-tips",
    icon: BookOpen,
    title: "Resume Tips for Students",
    color: "#6366f1",
    bg: "rgba(99,102,241,0.1)",
    border: "rgba(99,102,241,0.2)",
    tips: [
      "Keep your resume to 1 page — recruiters spend only 6 seconds on it",
      "Start every bullet point with a strong action verb (Built, Designed, Led)",
      "Include your projects, even if they are college assignments",
      "Add your GitHub link if you have coding projects",
      "Mention certifications from Coursera, Google, or NPTEL",
      "Tailor your resume for each job — don't use one resume everywhere",
      "Use a clean template — no fancy colours or photos for tech jobs",
    ],
  },
  {
    id: "portfolio",
    icon: Star,
    title: "Student Portfolio Tips",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.1)",
    border: "rgba(168,85,247,0.2)",
    tips: [
      "Create a free portfolio on GitHub Pages, Behance, or Notion",
      "Show 3-5 of your best projects — quality over quantity",
      "Write a short description: what you built, why, and what you learned",
      "Include screenshots or live links so recruiters can see your work",
      "For designers: show your design process, not just final outputs",
      "Update your portfolio every time you complete a new project",
      "Add a short About Me section that shows your personality",
    ],
  },
  {
    id: "linkedin",
    icon: Users,
    title: "LinkedIn Tips for Students",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.1)",
    border: "rgba(6,182,212,0.2)",
    tips: [
      "Create your LinkedIn profile before you even start college",
      "Use a professional photo — a clear face photo with good lighting",
      "Write a headline that shows your goal: 'Aspiring Software Engineer | MPC Student'",
      "Connect with alumni from your target colleges and companies",
      "Post about what you are learning — consistency builds your profile",
      "Turn on Open to Work for internship opportunities",
      "Message professionals politely for informational interviews",
    ],
  },
];

const Home = () => {
  const [activeStory, setActiveStory] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStory((prev) => (prev + 1) % stories.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="page-wrapper overflow-hidden">
      {/* ════════════════════════════════════════
          HERO SECTION
      ════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-10 pb-20">
        {/* Background orbs */}
        <div className="orb orb-indigo absolute" style={{ width: "600px", height: "600px", top: "-100px", left: "-200px", opacity: 0.25 }} />
        <div className="orb orb-purple absolute" style={{ width: "500px", height: "500px", top: "100px", right: "-150px", opacity: 0.2 }} />
        <div className="orb orb-blue absolute" style={{ width: "400px", height: "400px", bottom: "0px", left: "30%", opacity: 0.15 }} />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        <div className="relative max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-6"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-display"
              style={{
                background: "rgba(99,102,241,0.1)",
                border: "1px solid rgba(99,102,241,0.3)",
                color: "#a5b4fc",
              }}>
              <Sparkles size={14} className="text-indigo-400" />
              AI-Powered Career Guidance for Class 10 Students
              <Sparkles size={14} className="text-purple-400" />
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-800 text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight"
            style={{ letterSpacing: "-0.03em" }}
          >
            Find Your{" "}
            <span className="gradient-text">Perfect Career</span>
            <br />
            Path After 10th
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 font-body leading-relaxed"
          >
            Stop guessing. Take our AI-powered aptitude quiz and get a
            personalised stream recommendation, career roadmap, and guidance —
            built specifically for Indian students.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
          >
            <Link to="/quiz" className="btn-primary text-base px-8 py-4 group">
              <Brain size={20} />
              Take Free Quiz — 2 Minutes
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/careers" className="btn-secondary text-base px-8 py-4">
              <BookOpen size={20} />
              Explore Careers
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6 text-sm text-slate-500"
          >
            {[
              { icon: CheckCircle, text: "Free forever" },
              { icon: Zap, text: "Results in 2 minutes" },
              { icon: Shield, text: "No spam, ever" },
              { icon: Award, text: "AI-powered accuracy" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5">
                <Icon size={14} className="text-indigo-400" />
                <span>{text}</span>
              </div>
            ))}
          </motion.div>

          {/* Hero visual — Stream cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto"
          >
            {streams.map((stream, i) => (
              <motion.div
                key={stream.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="glass p-4 rounded-xl text-center hover:border-indigo-500/40 transition-all duration-300 cursor-pointer group"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                <div className="text-3xl mb-2">{stream.icon}</div>
                <div className={`font-display font-800 text-lg bg-gradient-to-r ${stream.color} bg-clip-text text-transparent`}>
                  {stream.name}
                </div>
                <div className="text-xs text-slate-500 mt-1 leading-tight">
                  {stream.fullName}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          PROBLEM SECTION
      ════════════════════════════════════════ */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div variants={fadeUp} className="flex justify-center">
              <span className="section-label">The Real Problem</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display font-800 text-3xl sm:text-4xl text-white mb-4" style={{ letterSpacing: "-0.02em" }}>
              Every Student After 10th Feels This
            </motion.h2>
            <motion.p variants={fadeUp} className="text-slate-400 max-w-xl mx-auto">
              You're not alone. Millions of students face these exact challenges — and we built CareerPath AI to solve them.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {problems.map(({ icon, text }) => (
              <motion.div
                key={text}
                variants={fadeUp}
                className="flex items-start gap-3 p-4 rounded-xl transition-all duration-300"
                style={{
                  background: "rgba(15,23,42,0.5)",
                  border: "1px solid rgba(99,102,241,0.1)",
                }}
              >
                <span className="text-2xl flex-shrink-0">{icon}</span>
                <p className="text-slate-300 text-sm font-body leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Solution bridge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.1))",
                border: "1px solid rgba(99,102,241,0.25)",
              }}>
              <Lightbulb size={20} className="text-yellow-400" />
              <span className="text-slate-200 font-body">
                <span className="font-display font-700 text-white">CareerPath AI</span> solves all of this — in under 2 minutes.
              </span>
              <ArrowRight size={16} className="text-indigo-400" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          FEATURES SECTION
      ════════════════════════════════════════ */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp} className="flex justify-center">
              <span className="section-label">Everything You Need</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display font-800 text-3xl sm:text-4xl text-white mb-4" style={{ letterSpacing: "-0.02em" }}>
              Your Complete Career{" "}
              <span className="gradient-text">Guidance Platform</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-slate-400 max-w-xl mx-auto">
              From quiz to roadmap — everything a 10th grade student needs to make the right career decision.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {features.map(({ icon: Icon, title, desc, color, bg }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="card-feature p-5"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: bg, border: `1px solid ${color}30` }}>
                  <Icon size={20} style={{ color }} />
                </div>
                <h3 className="font-display font-700 text-white text-sm mb-2">
                  {title}
                </h3>
                <p className="text-slate-500 text-xs font-body leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          HOW IT WORKS
      ════════════════════════════════════════ */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp} className="flex justify-center">
              <span className="section-label">Simple Process</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display font-800 text-3xl sm:text-4xl text-white" style={{ letterSpacing: "-0.02em" }}>
              How It Works
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ step, title, desc, icon: Icon }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-full h-px"
                    style={{ background: "linear-gradient(90deg, rgba(99,102,241,0.4), transparent)" }} />
                )}

                {/* Step number */}
                <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
                  style={{
                    background: "linear-gradient(135deg, rgba(79,70,229,0.2), rgba(124,58,237,0.1))",
                    border: "1px solid rgba(99,102,241,0.3)",
                  }}>
                  <Icon size={24} className="text-indigo-400" />
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-display font-700"
                    style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)", color: "white" }}>
                    {i + 1}
                  </div>
                </div>

                <h3 className="font-display font-700 text-white text-sm mb-2">{title}</h3>
                <p className="text-slate-500 text-xs font-body leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/register" className="btn-primary text-base px-8 py-4 group">
              <Play size={18} />
              Start For Free
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          CAREERS PREVIEW
      ════════════════════════════════════════ */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div variants={fadeUp} className="flex justify-center">
              <span className="section-label">Top Careers</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display font-800 text-3xl sm:text-4xl text-white mb-4" style={{ letterSpacing: "-0.02em" }}>
              Explore In-Demand{" "}
              <span className="gradient-text">Career Paths</span>
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {careers.slice(0, 4).map((career) => (
              <motion.div key={career.id} variants={fadeUp}>
                <Link
                  to={`/careers/${career.id}`}
                  className="block card group"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-2xl bg-gradient-to-br ${career.color}`}>
                    {career.icon}
                  </div>
                  <h3 className="font-display font-700 text-white text-sm mb-1">
                    {career.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3 line-clamp-2">
                    {career.shortDesc}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="badge text-xs">{career.stream}</span>
                    <span className="text-xs text-emerald-400 font-500">
                      {career.salary.split("–")[1]}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-xs text-indigo-400 group-hover:gap-2 transition-all">
                    <span>Explore</span>
                    <ArrowRight size={12} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-8">
            <Link to="/careers" className="btn-secondary">
              View All Careers
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          TIPS SECTIONS
      ════════════════════════════════════════ */}
      {tipSections.map((section, sIdx) => (
        <section
          key={section.id}
          id={section.id}
          className="py-16 px-4"
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden"
              style={{
                background: section.bg,
                border: `1px solid ${section.border}`,
              }}
            >
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${section.color}20`, border: `1px solid ${section.color}30` }}>
                    <section.icon size={20} style={{ color: section.color }} />
                  </div>
                  <h2 className="font-display font-800 text-xl text-white" style={{ letterSpacing: "-0.02em" }}>
                    {section.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {section.tips.map((tip, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: `${section.color}20` }}>
                        <CheckCircle size={12} style={{ color: section.color }} />
                      </div>
                      <p className="text-slate-300 text-sm font-body leading-relaxed">{tip}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* ════════════════════════════════════════
          SUCCESS STORIES
      ════════════════════════════════════════ */}
      <section id="success" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div variants={fadeUp} className="flex justify-center">
              <span className="section-label">Success Stories</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display font-800 text-3xl sm:text-4xl text-white mb-4" style={{ letterSpacing: "-0.02em" }}>
              Students Who Found Their{" "}
              <span className="gradient-text">Path</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-slate-400 max-w-lg mx-auto text-sm">
              Real journeys from confused 10th graders to confident career-focused students.
            </motion.p>
          </motion.div>

          {/* Featured story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong p-8 rounded-2xl mb-6 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-px"
              style={{ background: `linear-gradient(90deg, transparent, ${stories[activeStory].color}, transparent)` }} />

            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-display font-800 text-xl text-white flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${stories[activeStory].color}, ${stories[activeStory].color}88)` }}>
                {stories[activeStory].avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {Array(stories[activeStory].rating).fill(0).map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-200 font-body text-base leading-relaxed mb-4 italic">
                  "{stories[activeStory].story}"
                </p>
                <div>
                  <p className="font-display font-700 text-white text-sm">
                    {stories[activeStory].name}
                  </p>
                  <p className="text-slate-500 text-xs">
                    {stories[activeStory].location} • {stories[activeStory].stream}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Story dots */}
          <div className="flex justify-center gap-2 mb-8">
            {stories.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveStory(i)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: activeStory === i ? "24px" : "8px",
                  height: "8px",
                  background: activeStory === i
                    ? "linear-gradient(90deg, #6366f1, #a855f7)"
                    : "rgba(99,102,241,0.3)",
                }}
              />
            ))}
          </div>

          {/* All stories grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stories.map((story, i) => (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActiveStory(i)}
                className="card cursor-pointer"
                style={{
                  borderColor: activeStory === i
                    ? `${story.color}50`
                    : "rgba(99,102,241,0.15)",
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-700 text-sm text-white"
                    style={{ background: `linear-gradient(135deg, ${story.color}, ${story.color}88)` }}>
                    {story.avatar}
                  </div>
                  <div>
                    <p className="font-display font-700 text-white text-sm">{story.name}</p>
                    <p className="text-xs text-slate-500">{story.stream}</p>
                  </div>
                </div>
                <p className="text-slate-400 text-xs font-body leading-relaxed line-clamp-2">
                  "{story.story}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          FINAL CTA
      ════════════════════════════════════════ */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl p-10 sm:p-16 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(79,70,229,0.2), rgba(124,58,237,0.15), rgba(168,85,247,0.2))",
              border: "1px solid rgba(99,102,241,0.3)",
            }}
          >
            {/* Glow lines */}
            <div className="absolute top-0 left-1/4 right-1/4 h-px"
              style={{ background: "linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent)" }} />
            <div className="absolute bottom-0 left-1/4 right-1/4 h-px"
              style={{ background: "linear-gradient(90deg, transparent, #a855f7, #6366f1, transparent)" }} />

            <div className="text-5xl mb-4">🚀</div>
            <h2 className="font-display font-800 text-3xl sm:text-4xl text-white mb-4" style={{ letterSpacing: "-0.02em" }}>
              Your Future Starts{" "}
              <span className="gradient-text">Today</span>
            </h2>
            <p className="text-slate-400 mb-8 font-body max-w-lg mx-auto">
              Join thousands of students who stopped guessing and started planning. Take the quiz — it's free, takes 2 minutes, and could change everything.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn-primary text-base px-8 py-4 group">
                <Sparkles size={18} />
                Get Started Free
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/quiz" className="btn-secondary text-base px-8 py-4">
                <Brain size={18} />
                Take Quiz Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Floating Chatbot */}
      <Chatbot />
    </div>
  );
};

export default Home;