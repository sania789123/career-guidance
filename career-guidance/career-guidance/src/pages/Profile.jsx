import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Edit3,
  Save,
  X,
  LogOut,
  Brain,
  Star,
  TrendingUp,
  Award,
  BookOpen,
  Map,
  ChevronRight,
  Sparkles,
  Shield,
  Clock,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { careers } from "../data/careers";
import toast from "react-hot-toast";

const Profile = () => {
  const { user, isLoggedIn, logout, quizResult } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");

  if (!isLoggedIn) {
    return (
      <div className="page-wrapper flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong p-10 rounded-2xl text-center max-w-md"
        >
          <div className="text-5xl mb-4">👤</div>
          <h2 className="font-display font-800 text-2xl text-white mb-3">
            Login to View Profile
          </h2>
          <p className="text-slate-400 text-sm mb-6 font-body">
            Create a free account to track your career journey and save your
            progress.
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

  const savedCareers = user?.savedCareers || [];
  const progress = user?.progress || 10;

  const handleSave = () => {
    if (!name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }
    toast.success("Profile updated!");
    setEditing(false);
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate("/");
  };

  const savedCareerDetails = savedCareers
    .map((sc) => careers.find((c) => c.id === sc.id))
    .filter(Boolean);

  const achievements = [
    {
      icon: "🎯",
      title: "Profile Created",
      desc: "Welcome to CareerPath AI",
      done: true,
      color: "#6366f1",
    },
    {
      icon: "🧠",
      title: "Quiz Completed",
      desc: "Got stream recommendation",
      done: !!quizResult,
      color: "#a855f7",
    },
    {
      icon: "⭐",
      title: "Career Saved",
      desc: "Bookmarked a career",
      done: savedCareers.length > 0,
      color: "#f59e0b",
    },
    {
      icon: "🗺️",
      title: "Roadmap Explorer",
      desc: "Viewed a career roadmap",
      done: false,
      color: "#06b6d4",
    },
    {
      icon: "⚖️",
      title: "Career Comparator",
      desc: "Compared two careers",
      done: false,
      color: "#10b981",
    },
    {
      icon: "🏆",
      title: "Career Ready",
      desc: "Completed all steps",
      done: false,
      color: "#ec4899",
    },
  ];

  const completedAchievements = achievements.filter((a) => a.done).length;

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

      <div className="max-w-5xl mx-auto relative">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 mb-8"
        >
          <User size={16} className="text-indigo-400" />
          <span className="text-slate-500 text-sm">My Profile</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ── Left column ── */}
          <div className="flex flex-col gap-6">
            {/* Profile card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-strong p-6 rounded-2xl relative overflow-hidden"
            >
              {/* Top glow */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent)",
                }}
              />

              {/* Avatar */}
              <div className="flex flex-col items-center text-center mb-6">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center font-display font-800 text-3xl text-white mb-4 relative"
                  style={{
                    background:
                      "linear-gradient(135deg, #4f46e5, #7c3aed)",
                    boxShadow: "0 0 30px rgba(99,102,241,0.4)",
                  }}
                >
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                  <div
                    className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
                    style={{
                      background: "#10b981",
                      border: "2px solid #020617",
                    }}
                  >
                    <Shield size={10} className="text-white" />
                  </div>
                </div>

                {/* Name editing */}
                {editing ? (
                  <div className="w-full mb-2">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-field text-center text-sm mb-2"
                      autoFocus
                    />
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={handleSave}
                        className="btn-primary text-xs py-1.5 px-3"
                      >
                        <Save size={12} />
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setEditing(false);
                          setName(user?.name || "");
                        }}
                        className="btn-ghost text-xs py-1.5 px-3"
                      >
                        <X size={12} />
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mb-1">
                    <div className="flex items-center gap-2 justify-center">
                      <h2 className="font-display font-800 text-xl text-white">
                        {user?.name}
                      </h2>
                      <button
                        onClick={() => setEditing(true)}
                        className="text-slate-500 hover:text-indigo-400 transition-colors"
                      >
                        <Edit3 size={14} />
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-1.5 text-slate-500 text-xs font-body">
                  <Mail size={11} />
                  {user?.email}
                </div>
              </div>

              {/* Stream badge */}
              {quizResult && (
                <div
                  className="flex items-center justify-center gap-2 py-2 px-4 rounded-xl mb-4"
                  style={{
                    background: "rgba(99,102,241,0.12)",
                    border: "1px solid rgba(99,102,241,0.25)",
                  }}
                >
                  <span className="text-lg">
                    {quizResult.recommended === "MPC"
                      ? "⚛️"
                      : quizResult.recommended === "BiPC"
                      ? "🧬"
                      : quizResult.recommended === "MEC"
                      ? "📊"
                      : "🏛️"}
                  </span>
                  <div>
                    <p className="font-display font-700 text-xs text-slate-400">
                      Recommended Stream
                    </p>
                    <p className="font-display font-800 text-base gradient-text">
                      {quizResult.recommended}
                    </p>
                  </div>
                </div>
              )}

              {/* Progress ring */}
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-14 h-14 flex-shrink-0">
                  <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                    <circle
                      cx="28"
                      cy="28"
                      r="22"
                      fill="none"
                      stroke="rgba(99,102,241,0.15)"
                      strokeWidth="4"
                    />
                    <motion.circle
                      cx="28"
                      cy="28"
                      r="22"
                      fill="none"
                      stroke="url(#pGrad)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 22}`}
                      initial={{
                        strokeDashoffset: 2 * Math.PI * 22,
                      }}
                      animate={{
                        strokeDashoffset:
                          2 * Math.PI * 22 * (1 - progress / 100),
                      }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                    <defs>
                      <linearGradient
                        id="pGrad"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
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
                  <p className="text-slate-500 text-xs font-body">
                    Keep exploring to level up
                  </p>
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    label: "Saved",
                    value: savedCareers.length,
                    icon: Star,
                    color: "#f59e0b",
                  },
                  {
                    label: "Badges",
                    value: `${completedAchievements}/${achievements.length}`,
                    icon: Award,
                    color: "#6366f1",
                  },
                ].map(({ label, value, icon: Icon, color }) => (
                  <div
                    key={label}
                    className="p-3 rounded-xl text-center"
                    style={{
                      background: "rgba(15,23,42,0.5)",
                      border: "1px solid rgba(99,102,241,0.1)",
                    }}
                  >
                    <Icon
                      size={14}
                      className="mx-auto mb-1"
                      style={{ color }}
                    />
                    <p
                      className="font-display font-700 text-sm"
                      style={{ color }}
                    >
                      {value}
                    </p>
                    <p className="text-slate-600 text-xs">{label}</p>
                  </div>
                ))}
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 mt-4 py-2.5 rounded-xl text-sm font-body transition-all duration-200 text-rose-400 hover:text-rose-300"
                style={{
                  background: "rgba(244,63,94,0.05)",
                  border: "1px solid rgba(244,63,94,0.15)",
                }}
              >
                <LogOut size={14} />
                Logout
              </button>
            </motion.div>

            {/* Member since */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass p-4 rounded-xl"
            >
              <div className="flex items-center gap-2 text-slate-500 text-xs">
                <Clock size={12} className="text-indigo-400" />
                <span>Member since{" "}
                  {new Date(
                    user?.createdAt || Date.now()
                  ).toLocaleDateString("en-IN", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            </motion.div>
          </div>

          {/* ── Right column ── */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Quiz results */}
            {quizResult ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass p-6 rounded-2xl"
              >
                <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
                  <Brain size={15} className="text-indigo-400" />
                  My Quiz Results
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                  {Object.entries(quizResult.percentages || {})
                    .sort(([, a], [, b]) => b - a)
                    .map(([stream, pct]) => (
                      <div
                        key={stream}
                        className="text-center p-3 rounded-xl"
                        style={{
                          background:
                            stream === quizResult.recommended
                              ? "rgba(99,102,241,0.15)"
                              : "rgba(15,23,42,0.5)",
                          border:
                            stream === quizResult.recommended
                              ? "1px solid rgba(99,102,241,0.35)"
                              : "1px solid rgba(99,102,241,0.08)",
                        }}
                      >
                        <p
                          className="font-display font-800 text-lg"
                          style={{
                            color:
                              stream === quizResult.recommended
                                ? "#a5b4fc"
                                : "#64748b",
                          }}
                        >
                          {pct}%
                        </p>
                        <p className="text-xs text-slate-500">{stream}</p>
                        {stream === quizResult.recommended && (
                          <p className="text-xs text-indigo-400 mt-0.5">
                            ✓ Best fit
                          </p>
                        )}
                      </div>
                    ))}
                </div>
                <div className="flex gap-2">
                  <Link to="/quiz" className="btn-secondary text-xs py-2 px-4">
                    Retake Quiz
                  </Link>
                  <Link
                    to="/careers"
                    className="btn-primary text-xs py-2 px-4"
                  >
                    Explore Careers
                    <ChevronRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass p-6 rounded-2xl"
              >
                <h2 className="font-display font-700 text-white text-sm mb-3 flex items-center gap-2">
                  <Brain size={15} className="text-indigo-400" />
                  Career Quiz
                </h2>
                <p className="text-slate-400 text-sm font-body mb-4">
                  You haven't taken the quiz yet. Take it to get your
                  personalised stream recommendation!
                </p>
                <Link to="/quiz" className="btn-primary text-sm py-2.5 px-6">
                  <Brain size={15} />
                  Take Quiz Now
                  <ChevronRight size={14} />
                </Link>
              </motion.div>
            )}

            {/* Saved careers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass p-6 rounded-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-700 text-white text-sm flex items-center gap-2">
                  <Star size={15} className="text-yellow-400" />
                  Saved Careers ({savedCareerDetails.length})
                </h2>
                {savedCareerDetails.length > 0 && (
                  <Link
                    to="/careers"
                    className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    Browse more <ChevronRight size={10} />
                  </Link>
                )}
              </div>

              {savedCareerDetails.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-3">⭐</div>
                  <p className="text-slate-500 text-sm font-body mb-3">
                    No saved careers yet
                  </p>
                  <Link
                    to="/careers"
                    className="btn-secondary text-xs py-2 px-4"
                  >
                    <BookOpen size={12} />
                    Explore Careers
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {savedCareerDetails.map((career) => (
                    <Link
                      key={career.id}
                      to={`/careers/${career.id}`}
                      className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 hover:border-indigo-500/30 group"
                      style={{
                        background: "rgba(15,23,42,0.5)",
                        border: "1px solid rgba(99,102,241,0.1)",
                      }}
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl bg-gradient-to-br ${career.color} flex-shrink-0`}
                      >
                        {career.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-display font-700 text-white text-sm group-hover:text-indigo-300 transition-colors">
                          {career.title}
                        </p>
                        <p className="text-slate-500 text-xs font-body">
                          {career.salary} • {career.stream}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <Link
                          to={`/roadmap/${career.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 transition-all"
                          title="View roadmap"
                        >
                          <Map size={13} />
                        </Link>
                        <ChevronRight
                          size={14}
                          className="text-slate-600 group-hover:text-indigo-400 transition-colors self-center"
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass p-6 rounded-2xl"
            >
              <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
                <Award size={15} className="text-indigo-400" />
                Achievements ({completedAchievements}/{achievements.length})
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {achievements.map((achievement) => (
                  <motion.div
                    key={achievement.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center p-4 rounded-xl transition-all duration-200"
                    style={{
                      background: achievement.done
                        ? `${achievement.color}12`
                        : "rgba(15,23,42,0.4)",
                      border: achievement.done
                        ? `1px solid ${achievement.color}30`
                        : "1px solid rgba(99,102,241,0.08)",
                      opacity: achievement.done ? 1 : 0.5,
                    }}
                  >
                    <div
                      className="text-2xl mb-2"
                      style={{
                        filter: achievement.done
                          ? "none"
                          : "grayscale(100%)",
                      }}
                    >
                      {achievement.icon}
                    </div>
                    <p
                      className="font-display font-700 text-xs mb-0.5"
                      style={{
                        color: achievement.done
                          ? achievement.color
                          : "#475569",
                      }}
                    >
                      {achievement.title}
                    </p>
                    <p className="text-slate-600 text-xs font-body">
                      {achievement.desc}
                    </p>
                    {achievement.done && (
                      <div
                        className="mt-2 px-2 py-0.5 rounded-full text-xs font-display font-600"
                        style={{
                          background: `${achievement.color}20`,
                          color: achievement.color,
                        }}
                      >
                        Unlocked ✓
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {[
                {
                  icon: Brain,
                  label: "Take Quiz",
                  path: "/quiz",
                  color: "#6366f1",
                },
                {
                  icon: BookOpen,
                  label: "Careers",
                  path: "/careers",
                  color: "#a855f7",
                },
                {
                  icon: TrendingUp,
                  label: "Compare",
                  path: "/compare",
                  color: "#06b6d4",
                },
                {
                  icon: Map,
                  label: "Roadmaps",
                  path: "/careers",
                  color: "#10b981",
                },
              ].map(({ icon: Icon, label, path, color }) => (
                <Link
                  key={label}
                  to={path}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-200 hover:scale-105"
                  style={{
                    background: `${color}10`,
                    border: `1px solid ${color}20`,
                  }}
                >
                  <Icon size={20} style={{ color }} />
                  <span
                    className="text-xs font-display font-600"
                    style={{ color }}
                  >
                    {label}
                  </span>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;