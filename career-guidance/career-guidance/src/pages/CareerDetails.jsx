import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  TrendingUp,
  DollarSign,
  Clock,
  Star,
  CheckCircle,
  XCircle,
  Map,
  GitCompare,
  Building2,
  GraduationCap,
  Award,
  Zap,
  Target,
  BarChart3,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { careers } from "../data/careers";
import Chatbot from "../components/Chatbot";
import toast from "react-hot-toast";

const StatBar = ({ label, value, color = "#6366f1" }) => (
  <div>
    <div className="flex justify-between text-xs mb-1.5">
      <span className="text-slate-400">{label}</span>
      <span className="font-display font-600" style={{ color }}>
        {value}%
      </span>
    </div>
    <div className="progress-bar h-2">
      <motion.div
        className="h-full rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
      />
    </div>
  </div>
);

const CareerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isLoggedIn, saveCareer } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  const career = careers.find((c) => c.id === parseInt(id));
  const savedIds = user?.savedCareers?.map((c) => c.id) || [];
  const isSaved = savedIds.includes(career?.id);

  if (!career) {
    return (
      <div className="page-wrapper flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h2 className="font-display font-700 text-white text-xl mb-2">
            Career not found
          </h2>
          <Link to="/careers" className="btn-primary mt-4">
            Browse Careers
          </Link>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    if (!isLoggedIn) {
      toast.error("Please login to save careers!");
      return;
    }
    saveCareer(career);
    toast.success(isSaved ? "Removed from saved" : "Career saved! ⭐");
  };

  const relatedCareers = careers.filter((c) =>
    career.relatedCareers.includes(c.id)
  );

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "roadmap", label: "Roadmap" },
    { id: "skills", label: "Skills" },
    { id: "colleges", label: "Colleges" },
  ];

  return (
    <div className="page-wrapper px-4 py-10">
      {/* Orbs */}
      <div
        className="orb orb-indigo absolute"
        style={{
          width: "400px",
          height: "400px",
          top: "0",
          right: "-100px",
          opacity: 0.12,
        }}
      />

      <div className="max-w-5xl mx-auto relative">
        {/* ── Back button ── */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="text-sm font-body">Back</span>
        </motion.button>

        {/* ── Hero card ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-2xl overflow-hidden mb-6"
        >
          {/* Gradient top bar */}
          <div className={`h-2 w-full bg-gradient-to-r ${career.color}`} />

          <div className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Icon */}
              <div
                className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl bg-gradient-to-br ${career.color} flex-shrink-0`}
              >
                {career.icon}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="badge">{career.stream}</span>
                  <span className="badge">{career.category}</span>
                  <span className="badge-green badge">{career.demand} Demand</span>
                </div>
                <h1
                  className="font-display font-800 text-3xl text-white mb-2"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {career.title}
                </h1>
                <p className="text-slate-400 font-body text-sm leading-relaxed max-w-2xl">
                  {career.shortDesc}
                </p>

                {/* Key stats row */}
                <div className="flex flex-wrap gap-4 mt-4">
                  {[
                    {
                      icon: DollarSign,
                      label: "Salary",
                      value: career.salary,
                      color: "#10b981",
                    },
                    {
                      icon: Clock,
                      label: "Duration",
                      value: career.duration,
                      color: "#6366f1",
                    },
                    {
                      icon: TrendingUp,
                      label: "Growth",
                      value: career.growth,
                      color: "#a855f7",
                    },
                    {
                      icon: Target,
                      label: "Difficulty",
                      value: career.difficulty,
                      color: "#f59e0b",
                    },
                  ].map(({ icon: Icon, label, value, color }) => (
                    <div key={label} className="flex items-center gap-2">
                      <Icon size={14} style={{ color }} />
                      <div>
                        <p className="text-xs text-slate-500">{label}</p>
                        <p
                          className="text-xs font-display font-600"
                          style={{ color }}
                        >
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-row sm:flex-col gap-2 flex-shrink-0">
                <button
                  onClick={handleSave}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-display font-600 transition-all duration-200 ${
                    isSaved ? "text-yellow-400" : "text-slate-400"
                  }`}
                  style={{
                    background: isSaved
                      ? "rgba(245,158,11,0.1)"
                      : "rgba(99,102,241,0.08)",
                    border: isSaved
                      ? "1px solid rgba(245,158,11,0.3)"
                      : "1px solid rgba(99,102,241,0.15)",
                  }}
                >
                  {isSaved ? (
                    <BookmarkCheck size={15} />
                  ) : (
                    <Bookmark size={15} />
                  )}
                  {isSaved ? "Saved" : "Save"}
                </button>
                <Link
                  to={`/roadmap/${career.id}`}
                  className="btn-primary text-sm px-4 py-2"
                >
                  <Map size={14} />
                  Roadmap
                </Link>
                <Link
                  to={`/compare?a=${career.id}`}
                  className="btn-secondary text-sm px-4 py-2"
                >
                  <GitCompare size={14} />
                  Compare
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex gap-1 p-1 rounded-xl mb-6 w-fit"
          style={{
            background: "rgba(15,23,42,0.8)",
            border: "1px solid rgba(99,102,241,0.15)",
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-4 py-2 rounded-lg text-sm font-display font-600 transition-all duration-200"
              style={{
                background:
                  activeTab === tab.id
                    ? "linear-gradient(135deg, #4f46e5, #7c3aed)"
                    : "transparent",
                color:
                  activeTab === tab.id ? "#fff" : "#64748b",
                boxShadow:
                  activeTab === tab.id
                    ? "0 4px 15px rgba(99,102,241,0.3)"
                    : "none",
              }}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* ── Tab Content ── */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                {/* Description */}
                <div className="glass p-6 rounded-2xl">
                  <h2 className="font-display font-700 text-white text-sm mb-3 flex items-center gap-2">
                    <Sparkles size={15} className="text-indigo-400" />
                    About This Career
                  </h2>
                  <p className="text-slate-400 font-body text-sm leading-relaxed">
                    {career.description}
                  </p>
                </div>

                {/* Scope */}
                <div className="glass p-6 rounded-2xl">
                  <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
                    <Building2 size={15} className="text-indigo-400" />
                    Career Scope
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div
                      className="p-4 rounded-xl"
                      style={{
                        background: "rgba(99,102,241,0.08)",
                        border: "1px solid rgba(99,102,241,0.15)",
                      }}
                    >
                      <p className="text-xs text-indigo-400 font-display font-600 mb-1 uppercase tracking-wider">
                        Government Sector
                      </p>
                      <p className="text-slate-300 text-sm font-body">
                        {career.governmentScope}
                      </p>
                    </div>
                    <div
                      className="p-4 rounded-xl"
                      style={{
                        background: "rgba(168,85,247,0.08)",
                        border: "1px solid rgba(168,85,247,0.15)",
                      }}
                    >
                      <p className="text-xs text-purple-400 font-display font-600 mb-1 uppercase tracking-wider">
                        Private Sector
                      </p>
                      <p className="text-slate-300 text-sm font-body">
                        {career.privateScope}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Top companies */}
                <div className="glass p-6 rounded-2xl">
                  <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
                    <Building2 size={15} className="text-indigo-400" />
                    Top Companies / Employers
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {career.topCompanies.map((company) => (
                      <span
                        key={company}
                        className="px-3 py-1.5 rounded-lg text-xs font-body text-slate-300"
                        style={{
                          background: "rgba(15,23,42,0.8)",
                          border: "1px solid rgba(99,102,241,0.15)",
                        }}
                      >
                        {company}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div className="glass p-6 rounded-2xl">
                  <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
                    <Award size={15} className="text-indigo-400" />
                    Useful Certifications
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {career.certifications.map((cert) => (
                      <span key={cert} className="badge">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="flex flex-col gap-6">
                {/* Career metrics */}
                <div className="glass p-6 rounded-2xl">
                  <h2 className="font-display font-700 text-white text-sm mb-5 flex items-center gap-2">
                    <BarChart3 size={15} className="text-indigo-400" />
                    Career Metrics
                  </h2>
                  <div className="flex flex-col gap-4">
                    <StatBar
                      label="Future Scope"
                      value={career.futureScope}
                      color="#6366f1"
                    />
                    <StatBar
                      label="Job Security"
                      value={career.jobSecurity}
                      color="#10b981"
                    />
                    <StatBar
                      label="Work-Life Balance"
                      value={career.workLifeBalance}
                      color="#f59e0b"
                    />
                    <StatBar
                      label="Match Score"
                      value={career.match}
                      color="#a855f7"
                    />
                  </div>
                </div>

                {/* Related careers */}
                {relatedCareers.length > 0 && (
                  <div className="glass p-5 rounded-2xl">
                    <h2 className="font-display font-700 text-white text-sm mb-3">
                      Related Careers
                    </h2>
                    <div className="flex flex-col gap-2">
                      {relatedCareers.map((rc) => (
                        <Link
                          key={rc.id}
                          to={`/careers/${rc.id}`}
                          className="flex items-center gap-3 p-2 rounded-lg transition-all hover:bg-indigo-500/10 group"
                        >
                          <span className="text-xl">{rc.icon}</span>
                          <span className="text-sm text-slate-300 group-hover:text-white transition-colors font-body">
                            {rc.title}
                          </span>
                          <ChevronRight
                            size={14}
                            className="text-slate-600 ml-auto group-hover:text-indigo-400"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Scholarships */}
                <div className="glass p-5 rounded-2xl">
                  <h2 className="font-display font-700 text-white text-sm mb-3 flex items-center gap-2">
                    <GraduationCap size={14} className="text-indigo-400" />
                    Scholarships Available
                  </h2>
                  <div className="flex flex-col gap-2">
                    {career.scholarships.map((s) => (
                      <div
                        key={s}
                        className="flex items-center gap-2 text-xs text-slate-400 font-body"
                      >
                        <Star size={10} className="text-yellow-400 flex-shrink-0" />
                        {s}
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/scholarships"
                    className="text-xs text-indigo-400 flex items-center gap-1 mt-3 hover:text-indigo-300"
                  >
                    View all scholarships <ChevronRight size={10} />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* ROADMAP TAB */}
          {activeTab === "roadmap" && (
            <div className="glass p-6 sm:p-8 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-700 text-white text-base flex items-center gap-2">
                  <Map size={16} className="text-indigo-400" />
                  Roadmap to {career.title}
                </h2>
                <Link
                  to={`/roadmap/${career.id}`}
                  className="btn-primary text-xs py-2 px-4"
                >
                  Full Roadmap View
                </Link>
              </div>

              <div className="relative flex flex-col gap-0">
                {career.roadmap.map((step, i) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="relative flex gap-4 pb-8"
                  >
                    {/* Vertical line */}
                    {i < career.roadmap.length - 1 && (
                      <div
                        className="absolute left-[19px] top-10 bottom-0 w-0.5"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(99,102,241,0.4), transparent)",
                        }}
                      />
                    )}

                    {/* Step circle */}
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-display font-700 text-sm flex-shrink-0"
                      style={{
                        background: step.done
                          ? "linear-gradient(135deg, #4f46e5, #7c3aed)"
                          : "rgba(15,23,42,0.8)",
                        border: step.done
                          ? "none"
                          : "2px solid rgba(99,102,241,0.3)",
                        color: step.done ? "#fff" : "#6366f1",
                        boxShadow: step.done
                          ? "0 0 15px rgba(99,102,241,0.4)"
                          : "none",
                      }}
                    >
                      {step.done ? (
                        <CheckCircle size={18} />
                      ) : (
                        step.step
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display font-700 text-white text-sm">
                          {step.title}
                        </h3>
                        {step.done && (
                          <span className="badge-green badge text-xs">
                            Start Here
                          </span>
                        )}
                      </div>
                      <p className="text-slate-500 text-sm font-body">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* SKILLS TAB */}
          {activeTab === "skills" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Current skills needed */}
              <div className="glass p-6 rounded-2xl">
                <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
                  <CheckCircle size={15} className="text-emerald-400" />
                  Skills Required
                </h2>
                <div className="flex flex-col gap-3">
                  {career.skills.map((skill, i) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-center gap-3 p-3 rounded-xl"
                      style={{
                        background: "rgba(16,185,129,0.06)",
                        border: "1px solid rgba(16,185,129,0.15)",
                      }}
                    >
                      <CheckCircle
                        size={14}
                        className="text-emerald-400 flex-shrink-0"
                      />
                      <span className="text-slate-300 text-sm font-body">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Skills to develop */}
              <div className="glass p-6 rounded-2xl">
                <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
                  <Zap size={15} className="text-yellow-400" />
                  Skills to Develop
                </h2>
                <div className="flex flex-col gap-3">
                  {career.missingSkills.map((skill, i) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-center gap-3 p-3 rounded-xl"
                      style={{
                        background: "rgba(245,158,11,0.06)",
                        border: "1px solid rgba(245,158,11,0.15)",
                      }}
                    >
                      <XCircle
                        size={14}
                        className="text-yellow-400 flex-shrink-0"
                      />
                      <span className="text-slate-300 text-sm font-body">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <div
                  className="mt-4 p-3 rounded-xl text-xs text-slate-400 font-body"
                  style={{
                    background: "rgba(99,102,241,0.06)",
                    border: "1px solid rgba(99,102,241,0.12)",
                  }}
                >
                  💡 Start with free resources on YouTube, Coursera, and
                  NPTEL to build these skills
                </div>
              </div>
            </div>
          )}

          {/* COLLEGES TAB */}
          {activeTab === "colleges" && (
            <div className="glass p-6 sm:p-8 rounded-2xl">
              <h2 className="font-display font-700 text-white text-base mb-6 flex items-center gap-2">
                <GraduationCap size={16} className="text-indigo-400" />
                Top Colleges for {career.title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {career.topColleges.map((college, i) => (
                  <motion.div
                    key={college}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3 p-4 rounded-xl"
                    style={{
                      background: "rgba(15,23,42,0.6)",
                      border: "1px solid rgba(99,102,241,0.12)",
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-700 text-sm flex-shrink-0"
                      style={{
                        background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                        color: "#fff",
                      }}
                    >
                      {i + 1}
                    </div>
                    <span className="text-slate-300 text-sm font-body">
                      {college}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div
                className="mt-6 p-4 rounded-xl text-sm text-slate-400 font-body"
                style={{
                  background: "rgba(99,102,241,0.06)",
                  border: "1px solid rgba(99,102,241,0.12)",
                }}
              >
                🎯 <strong className="text-slate-300">Entrance Exam:</strong>{" "}
                Prepare for{" "}
                <span className="text-indigo-400 font-600">
                  {careers.find((c) => c.id === career.id)?.stream === "MPC"
                    ? "JEE Main / JEE Advanced / EAMCET"
                    : careers.find((c) => c.id === career.id)?.stream === "BiPC"
                    ? "NEET UG"
                    : careers.find((c) => c.id === career.id)?.stream === "MEC"
                    ? "CA Foundation / CUET / BBA Entrance"
                    : "UPSC / State PSC / CLAT"}
                </span>{" "}
                to get into these colleges.
              </div>
            </div>
          )}
        </motion.div>

        {/* ── Bottom action bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-3 mt-8 p-4 rounded-2xl"
          style={{
            background: "rgba(15,23,42,0.6)",
            border: "1px solid rgba(99,102,241,0.15)",
          }}
        >
          <Link
            to={`/roadmap/${career.id}`}
            className="btn-primary flex-1 justify-center py-3"
          >
            <Map size={16} />
            View Full Roadmap
            <ChevronRight size={16} />
          </Link>
          <Link
            to={`/compare?a=${career.id}`}
            className="btn-secondary flex-1 justify-center py-3"
          >
            <GitCompare size={16} />
            Compare with Another
          </Link>
          <Link
            to="/careers"
            className="btn-ghost flex-1 justify-center py-3"
          >
            Browse More Careers
          </Link>
        </motion.div>
      </div>

      <Chatbot />
    </div>
  );
};

export default CareerDetails;