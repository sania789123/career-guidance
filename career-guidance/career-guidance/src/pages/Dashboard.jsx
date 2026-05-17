import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Brain,
  TrendingUp,
  BookOpen,
  GraduationCap,
  ArrowRight,
  Target,
  Zap,
  Star,
  GitCompare,
  Map,
  CheckCircle,
  Clock,
  Award,
  Sparkles,
  ChevronRight,
  LayoutDashboard,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { careers } from "../data/careers";
import Chatbot from "../components/Chatbot";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const Dashboard = () => {
  const { user, quizResult, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  // If not logged in — show guest dashboard prompt
  if (!isLoggedIn) {
    return (
      <div className="page-wrapper px-4 flex items-center justify-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong p-10 rounded-2xl text-center max-w-md"
        >
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="font-display font-800 text-2xl text-white mb-3">
            Login to View Dashboard
          </h2>
          <p className="text-slate-400 text-sm mb-6 font-body">
            Create a free account to save your quiz results, track progress,
            and access your personalised career dashboard.
          </p>
          <div className="flex flex-col gap-3">
            <Link to="/register" className="btn-primary justify-center py-3">
              <Sparkles size={16} />
              Create Free Account
            </Link>
            <Link to="/login" className="btn-secondary justify-center py-3">
              Login
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // Recommended careers based on quiz
  const recommendedCareers = quizResult
    ? careers.filter((c) => c.stream === quizResult.recommended).slice(0, 3)
    : careers.slice(0, 3);

  const savedCareers = user?.savedCareers || [];
  const progress = user?.progress || 10;

  // Journey steps
  const journeySteps = [
    {
      id: 1,
      title: "Account Created",
      desc: "You're registered and ready",
      done: true,
      icon: CheckCircle,
      color: "#10b981",
    },
    {
      id: 2,
      title: "Take Quiz",
      desc: "Get your stream recommendation",
      done: !!quizResult,
      icon: Brain,
      color: "#6366f1",
      path: "/quiz",
    },
    {
      id: 3,
      title: "Explore Careers",
      desc: "Browse careers that suit you",
      done: false,
      icon: BookOpen,
      color: "#a855f7",
      path: "/careers",
    },
    {
      id: 4,
      title: "View Roadmap",
      desc: "Get step-by-step guidance",
      done: false,
      icon: Map,
      color: "#06b6d4",
      path: quizResult ? `/roadmap/1` : "/careers",
    },
    {
      id: 5,
      title: "Save Your Plan",
      desc: "Bookmark favourite careers",
      done: savedCareers.length > 0,
      icon: Star,
      color: "#f59e0b",
      path: "/careers",
    },
  ];

  const completedSteps = journeySteps.filter((s) => s.done).length;

  // Quick action cards
  const quickActions = [
    {
      icon: Brain,
      title: quizResult ? "Retake Quiz" : "Take Quiz",
      desc: quizResult
        ? `Your stream: ${quizResult.recommended}`
        : "Find your perfect stream",
      path: "/quiz",
      color: "#6366f1",
      bg: "rgba(99,102,241,0.1)",
      border: "rgba(99,102,241,0.2)",
    },
    {
      icon: BookOpen,
      title: "Explore Careers",
      desc: "Browse all career paths",
      path: "/careers",
      color: "#a855f7",
      bg: "rgba(168,85,247,0.1)",
      border: "rgba(168,85,247,0.2)",
    },
    {
      icon: GitCompare,
      title: "Compare Careers",
      desc: "Side-by-side comparison",
      path: "/compare",
      color: "#06b6d4",
      bg: "rgba(6,182,212,0.1)",
      border: "rgba(6,182,212,0.2)",
    },
    {
      icon: GraduationCap,
      title: "Scholarships",
      desc: "Find funding for your future",
      path: "/scholarships",
      color: "#10b981",
      bg: "rgba(16,185,129,0.1)",
      border: "rgba(16,185,129,0.2)",
    },
  ];

  return (
    <div className="page-wrapper px-4 py-10">
      {/* Orbs */}
      <div
        className="orb orb-indigo absolute"
        style={{
          width: "400px",
          height: "400px",
          top: "5%",
          right: "-100px",
          opacity: 0.12,
        }}
      />
      <div
        className="orb orb-purple absolute"
        style={{
          width: "300px",
          height: "300px",
          bottom: "10%",
          left: "-80px",
          opacity: 0.1,
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        {/* ── Welcome Header ── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="mb-10"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-2 mb-1">
            <LayoutDashboard size={16} className="text-indigo-400" />
            <span className="text-slate-500 text-sm">Dashboard</span>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <h1
                className="font-display font-800 text-3xl sm:text-4xl text-white"
                style={{ letterSpacing: "-0.02em" }}
              >
                Hey, {user?.name?.split(" ")[0]} 👋
              </h1>
              <p className="text-slate-400 font-body mt-1">
                {quizResult
                  ? `Your recommended stream is ${quizResult.recommended} — let's explore your path!`
                  : "Take the quiz to get your personalised career recommendations."}
              </p>
            </div>

            {/* Progress badge */}
            <div
              className="glass px-5 py-3 rounded-xl flex items-center gap-3 self-start"
              style={{ border: "1px solid rgba(99,102,241,0.2)" }}
            >
              <div className="relative w-12 h-12">
                <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
                  <circle
                    cx="24" cy="24" r="20"
                    fill="none"
                    stroke="rgba(99,102,241,0.15)"
                    strokeWidth="4"
                  />
                  <circle
                    cx="24" cy="24" r="20"
                    fill="none"
                    stroke="url(#progressGrad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 20}`}
                    strokeDashoffset={`${2 * Math.PI * 20 * (1 - progress / 100)}`}
                    style={{ transition: "stroke-dashoffset 1s ease" }}
                  />
                  <defs>
                    <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#4f46e5" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display font-700 text-xs text-white">
                    {progress}%
                  </span>
                </div>
              </div>
              <div>
                <p className="font-display font-600 text-white text-sm">
                  Journey Progress
                </p>
                <p className="text-slate-500 text-xs">
                  {completedSteps}/{journeySteps.length} steps done
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Quiz CTA (if not taken) ── */}
        {!quizResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative rounded-2xl p-6 sm:p-8 mb-8 overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(79,70,229,0.2), rgba(124,58,237,0.15))",
              border: "1px solid rgba(99,102,241,0.3)",
            }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent)",
              }}
            />
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                  style={{ background: "rgba(99,102,241,0.2)" }}
                >
                  🎯
                </div>
                <div>
                  <h3 className="font-display font-700 text-white text-lg mb-1">
                    Take Your Career Quiz
                  </h3>
                  <p className="text-slate-400 text-sm font-body">
                    10 questions • 2 minutes • Personalised results
                  </p>
                </div>
              </div>
              <Link
                to="/quiz"
                className="btn-primary px-8 py-3 flex-shrink-0"
              >
                <Brain size={18} />
                Start Quiz
                <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}

        {/* ── Quiz Result Summary (if taken) ── */}
        {quizResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-6 rounded-2xl mb-8"
          >
            <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
              <div>
                <h3 className="font-display font-700 text-white text-base mb-3 flex items-center gap-2">
                  <Target size={16} className="text-indigo-400" />
                  Your Quiz Results
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {Object.entries(quizResult.percentages || {})
                    .sort(([, a], [, b]) => b - a)
                    .map(([stream, pct]) => (
                      <div key={stream} className="flex flex-col items-center">
                        <span
                          className={`badge ${stream === quizResult.recommended ? "badge" : ""}`}
                          style={
                            stream === quizResult.recommended
                              ? {
                                  background: "rgba(99,102,241,0.25)",
                                  borderColor: "rgba(99,102,241,0.5)",
                                  color: "#a5b4fc",
                                }
                              : {}
                          }
                        >
                          {stream} — {pct}%
                        </span>
                      </div>
                    ))}
                </div>
              </div>
              <div className="text-center sm:text-right">
                <div
                  className="inline-flex flex-col items-center px-5 py-3 rounded-xl"
                  style={{
                    background: "rgba(99,102,241,0.1)",
                    border: "1px solid rgba(99,102,241,0.25)",
                  }}
                >
                  <span className="text-3xl mb-1">
                    {quizResult.recommended === "MPC"
                      ? "⚛️"
                      : quizResult.recommended === "BiPC"
                      ? "🧬"
                      : quizResult.recommended === "MEC"
                      ? "📊"
                      : "🏛️"}
                  </span>
                  <span className="font-display font-800 text-xl gradient-text">
                    {quizResult.recommended}
                  </span>
                  <span className="text-slate-500 text-xs">Recommended</span>
                </div>
              </div>
            </div>

            {/* Mini progress bars */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
              {Object.entries(quizResult.percentages || {}).map(
                ([stream, pct]) => (
                  <div key={stream}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-500">{stream}</span>
                      <span className="text-slate-400">{pct}%</span>
                    </div>
                    <div className="progress-bar h-1.5">
                      <motion.div
                        className="progress-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 1 }}
                        style={{
                          background:
                            stream === quizResult.recommended
                              ? "linear-gradient(90deg, #4f46e5, #a855f7)"
                              : "rgba(99,102,241,0.3)",
                        }}
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          </motion.div>
        )}

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Quick actions */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
            >
              <motion.h2
                variants={fadeUp}
                className="font-display font-700 text-white text-base mb-4 flex items-center gap-2"
              >
                <Zap size={16} className="text-indigo-400" />
                Quick Actions
              </motion.h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {quickActions.map(
                  ({ icon: Icon, title, desc, path, color, bg, border }) => (
                    <motion.div key={title} variants={fadeUp}>
                      <Link
                        to={path}
                        className="flex flex-col gap-3 p-4 rounded-xl transition-all duration-300 hover:scale-[1.03] group"
                        style={{ background: bg, border: `1px solid ${border}` }}
                      >
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center"
                          style={{ background: `${color}20` }}
                        >
                          <Icon size={18} style={{ color }} />
                        </div>
                        <div>
                          <p className="font-display font-700 text-white text-xs mb-0.5">
                            {title}
                          </p>
                          <p className="text-slate-500 text-xs font-body leading-tight">
                            {desc}
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>

            {/* Recommended careers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-700 text-white text-base flex items-center gap-2">
                  <TrendingUp size={16} className="text-indigo-400" />
                  {quizResult
                    ? `Top Careers for ${quizResult.recommended}`
                    : "Explore Careers"}
                </h2>
                <Link
                  to="/careers"
                  className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                >
                  View all
                  <ChevronRight size={12} />
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                {recommendedCareers.map((career, i) => (
                  <motion.div
                    key={career.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <Link
                      to={`/careers/${career.id}`}
                      className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 group hover:border-indigo-500/30"
                      style={{
                        background: "rgba(15,23,42,0.5)",
                        border: "1px solid rgba(99,102,241,0.12)",
                      }}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-br ${career.color} flex-shrink-0`}
                      >
                        {career.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display font-700 text-white text-sm truncate">
                            {career.title}
                          </h3>
                          <span className="badge text-xs flex-shrink-0">
                            {career.match}% match
                          </span>
                        </div>
                        <p className="text-slate-500 text-xs font-body mt-0.5 truncate">
                          {career.shortDesc}
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-emerald-400 font-500">
                            {career.salary}
                          </span>
                          <span className="text-xs text-slate-600">•</span>
                          <span className="text-xs text-slate-500">
                            {career.demand} demand
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        size={16}
                        className="text-slate-600 group-hover:text-indigo-400 transition-colors flex-shrink-0"
                      />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Saved careers */}
            {savedCareers.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h2 className="font-display font-700 text-white text-base flex items-center gap-2 mb-4">
                  <Star size={16} className="text-yellow-400" />
                  Saved Careers
                </h2>
                <div className="flex flex-wrap gap-2">
                  {savedCareers.map((career) => (
                    <Link
                      key={career.id}
                      to={`/careers/${career.id}`}
                      className="badge hover:border-indigo-400/50 transition-colors"
                    >
                      {career.title}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-6">
            {/* Journey tracker */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass p-5 rounded-2xl"
            >
              <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
                <Award size={16} className="text-indigo-400" />
                Your Journey
              </h2>

              <div className="relative flex flex-col gap-0">
                {journeySteps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.id} className="relative flex gap-3">
                      {/* Vertical line */}
                      {i < journeySteps.length - 1 && (
                        <div
                          className="absolute left-[15px] top-8 w-0.5 h-8"
                          style={{
                            background: step.done
                              ? "rgba(99,102,241,0.5)"
                              : "rgba(99,102,241,0.1)",
                          }}
                        />
                      )}

                      {/* Icon */}
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                        style={{
                          background: step.done
                            ? `${step.color}20`
                            : "rgba(30,41,59,0.8)",
                          border: step.done
                            ? `1px solid ${step.color}40`
                            : "1px solid rgba(99,102,241,0.1)",
                        }}
                      >
                        <Icon
                          size={14}
                          style={{
                            color: step.done ? step.color : "#475569",
                          }}
                        />
                      </div>

                      {/* Content */}
                      <div className="pb-6">
                        <div className="flex items-center gap-2">
                          <p
                            className="font-display font-600 text-xs"
                            style={{
                              color: step.done ? "#e2e8f0" : "#64748b",
                            }}
                          >
                            {step.title}
                          </p>
                          {step.done && (
                            <CheckCircle
                              size={10}
                              className="text-emerald-400"
                            />
                          )}
                        </div>
                        <p className="text-slate-600 text-xs font-body mt-0.5">
                          {step.desc}
                        </p>
                        {!step.done && step.path && (
                          <Link
                            to={step.path}
                            className="text-indigo-400 text-xs flex items-center gap-1 mt-1 hover:text-indigo-300"
                          >
                            Go <ChevronRight size={10} />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="glass p-5 rounded-2xl"
            >
              <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
                <TrendingUp size={16} className="text-indigo-400" />
                Your Stats
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    label: "Quiz Status",
                    value: quizResult ? "Complete ✓" : "Not taken",
                    color: quizResult ? "#10b981" : "#64748b",
                  },
                  {
                    label: "Stream",
                    value: quizResult?.recommended || "—",
                    color: "#a5b4fc",
                  },
                  {
                    label: "Saved Careers",
                    value: savedCareers.length,
                    color: "#f59e0b",
                  },
                  {
                    label: "Progress",
                    value: `${progress}%`,
                    color: "#6366f1",
                  },
                ].map(({ label, value, color }) => (
                  <div
                    key={label}
                    className="p-3 rounded-xl text-center"
                    style={{
                      background: "rgba(15,23,42,0.5)",
                      border: "1px solid rgba(99,102,241,0.1)",
                    }}
                  >
                    <p
                      className="font-display font-700 text-sm"
                      style={{ color }}
                    >
                      {value}
                    </p>
                    <p className="text-slate-600 text-xs mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Tip of the day */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="p-5 rounded-2xl relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(168,85,247,0.08))",
                border: "1px solid rgba(99,102,241,0.2)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Clock size={14} className="text-indigo-400" />
                <span className="text-xs font-display font-600 text-indigo-400 uppercase tracking-wider">
                  Tip of the Day
                </span>
              </div>
              <p className="text-slate-300 text-sm font-body leading-relaxed">
                "Start building your skills portfolio today — even one small project
                on GitHub makes you stand out to college admissions and employers."
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <Chatbot />
    </div>
  );
};

export default Dashboard;