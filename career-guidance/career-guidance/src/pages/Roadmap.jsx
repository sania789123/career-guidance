import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Map,
  CheckCircle,
  Clock,
  Target,
  TrendingUp,
  DollarSign,
  BookOpen,
  GraduationCap,
  Star,
  ChevronRight,
  Sparkles,
  Award,
  Zap,
  Download,
} from "lucide-react";
import { careers } from "../data/careers";
import Chatbot from "../components/Chatbot";

const Roadmap = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const career = careers.find((c) => c.id === parseInt(id));

  if (!career) {
    return (
      <div className="page-wrapper flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🗺️</div>
          <h2 className="font-display font-700 text-white text-xl mb-4">
            Roadmap not found
          </h2>
          <Link to="/careers" className="btn-primary">
            Browse Careers
          </Link>
        </div>
      </div>
    );
  }

  const totalSteps = career.roadmap.length;
  const completedSteps = career.roadmap.filter((s) => s.done).length;
  const progressPct = Math.round((completedSteps / totalSteps) * 100);

  // Phase grouping
  const phases = [
    {
      label: "Phase 1 — School",
      color: "#6366f1",
      bg: "rgba(99,102,241,0.1)",
      border: "rgba(99,102,241,0.25)",
      steps: career.roadmap.slice(0, 2),
      startIdx: 0,
    },
    {
      label: "Phase 2 — Entrance",
      color: "#a855f7",
      bg: "rgba(168,85,247,0.1)",
      border: "rgba(168,85,247,0.25)",
      steps: career.roadmap.slice(2, 4),
      startIdx: 2,
    },
    {
      label: "Phase 3 — College",
      color: "#06b6d4",
      bg: "rgba(6,182,212,0.1)",
      border: "rgba(6,182,212,0.25)",
      steps: career.roadmap.slice(4, 6),
      startIdx: 4,
    },
    {
      label: "Phase 4 — Career",
      color: "#10b981",
      bg: "rgba(16,185,129,0.1)",
      border: "rgba(16,185,129,0.25)",
      steps: career.roadmap.slice(6),
      startIdx: 6,
    },
  ].filter((p) => p.steps.length > 0);

  return (
    <div className="page-wrapper px-4 py-10">
      {/* Orbs */}
      <div
        className="orb orb-indigo absolute"
        style={{
          width: "500px",
          height: "500px",
          top: "0",
          left: "-150px",
          opacity: 0.12,
        }}
      />
      <div
        className="orb orb-purple absolute"
        style={{
          width: "400px",
          height: "400px",
          bottom: "10%",
          right: "-100px",
          opacity: 0.1,
        }}
      />

      <div className="max-w-4xl mx-auto relative">
        {/* ── Back ── */}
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

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-2xl overflow-hidden mb-8"
        >
          <div className={`h-1.5 w-full bg-gradient-to-r ${career.color}`} />
          <div className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Icon + info */}
              <div className="flex items-center gap-4">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl bg-gradient-to-br ${career.color} flex-shrink-0`}
                >
                  {career.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Map size={14} className="text-indigo-400" />
                    <span className="text-xs text-indigo-400 font-display font-600 uppercase tracking-wider">
                      Career Roadmap
                    </span>
                  </div>
                  <h1
                    className="font-display font-800 text-2xl sm:text-3xl text-white"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    Roadmap to{" "}
                    <span className="gradient-text">{career.title}</span>
                  </h1>
                  <p className="text-slate-400 text-sm font-body mt-1">
                    {career.duration} journey • {totalSteps} key milestones
                  </p>
                </div>
              </div>

              {/* Overall progress */}
              <div className="sm:ml-auto text-center">
                <div className="relative w-20 h-20 mx-auto mb-2">
                  <svg
                    className="w-20 h-20 -rotate-90"
                    viewBox="0 0 80 80"
                  >
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      fill="none"
                      stroke="rgba(99,102,241,0.15)"
                      strokeWidth="6"
                    />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="32"
                      fill="none"
                      stroke="url(#rGrad)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 32}`}
                      strokeDashoffset={`${
                        2 * Math.PI * 32 * (1 - progressPct / 100)
                      }`}
                      initial={{
                        strokeDashoffset: 2 * Math.PI * 32,
                      }}
                      animate={{
                        strokeDashoffset:
                          2 * Math.PI * 32 * (1 - progressPct / 100),
                      }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                    <defs>
                      <linearGradient
                        id="rGrad"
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
                    <span className="font-display font-800 text-lg text-white">
                      {progressPct}%
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-body">
                  {completedSteps}/{totalSteps} steps
                </p>
              </div>
            </div>

            {/* Quick stats */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6"
              style={{
                borderTop: "1px solid rgba(99,102,241,0.12)",
              }}
            >
              {[
                {
                  icon: DollarSign,
                  label: "Target Salary",
                  value: career.salary,
                  color: "#10b981",
                },
                {
                  icon: Clock,
                  label: "Total Duration",
                  value: career.duration.split("(")[0].trim(),
                  color: "#6366f1",
                },
                {
                  icon: Target,
                  label: "Difficulty",
                  value: career.difficulty,
                  color: "#f59e0b",
                },
                {
                  icon: TrendingUp,
                  label: "Job Growth",
                  value: career.growth,
                  color: "#a855f7",
                },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="text-center">
                  <Icon
                    size={16}
                    className="mx-auto mb-1"
                    style={{ color }}
                  />
                  <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                  <p
                    className="font-display font-700 text-xs"
                    style={{ color }}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Phase-based Roadmap ── */}
        <div className="flex flex-col gap-6 mb-8">
          {phases.map((phase, phaseIdx) => (
            <motion.div
              key={phase.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: phaseIdx * 0.15 }}
              className="rounded-2xl overflow-hidden"
              style={{
                background: phase.bg,
                border: `1px solid ${phase.border}`,
              }}
            >
              {/* Phase header */}
              <div
                className="px-6 py-3 flex items-center gap-2"
                style={{
                  background: `${phase.bg}`,
                  borderBottom: `1px solid ${phase.border}`,
                }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: phase.color }}
                />
                <span
                  className="font-display font-700 text-sm uppercase tracking-wider"
                  style={{ color: phase.color }}
                >
                  {phase.label}
                </span>
              </div>

              {/* Steps in this phase */}
              <div className="p-6 flex flex-col gap-0">
                {phase.steps.map((step, stepIdx) => {
                  const globalIdx = phase.startIdx + stepIdx;
                  const isLast =
                    stepIdx === phase.steps.length - 1 &&
                    phaseIdx === phases.length - 1;

                  return (
                    <motion.div
                      key={step.step}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: phaseIdx * 0.15 + stepIdx * 0.1,
                      }}
                      className="relative flex gap-4"
                    >
                      {/* Connector line */}
                      {!isLast && (
                        <div
                          className="absolute left-[19px] top-10 bottom-0 w-0.5"
                          style={{
                            background: step.done
                              ? phase.color + "60"
                              : "rgba(99,102,241,0.1)",
                            minHeight: "32px",
                          }}
                        />
                      )}

                      {/* Step circle */}
                      <div className="relative flex-shrink-0 pb-8">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            delay: phaseIdx * 0.15 + stepIdx * 0.1 + 0.1,
                            type: "spring",
                          }}
                          className="w-10 h-10 rounded-full flex items-center justify-center font-display font-700 text-sm"
                          style={{
                            background: step.done
                              ? `linear-gradient(135deg, ${phase.color}, ${phase.color}99)`
                              : "rgba(15,23,42,0.8)",
                            border: step.done
                              ? "none"
                              : `2px solid ${phase.color}40`,
                            color: step.done ? "#fff" : phase.color,
                            boxShadow: step.done
                              ? `0 0 15px ${phase.color}40`
                              : "none",
                          }}
                        >
                          {step.done ? (
                            <CheckCircle size={18} />
                          ) : (
                            globalIdx + 1
                          )}
                        </motion.div>
                      </div>

                      {/* Step content */}
                      <div className="flex-1 pb-8">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-display font-700 text-white text-sm">
                            {step.title}
                          </h3>
                          {step.done && (
                            <span
                              className="px-2 py-0.5 rounded-full text-xs font-display font-600"
                              style={{
                                background: "rgba(16,185,129,0.15)",
                                border: "1px solid rgba(16,185,129,0.3)",
                                color: "#6ee7b7",
                              }}
                            >
                              ✓ Starting Point
                            </span>
                          )}
                        </div>
                        <p className="text-slate-500 text-sm font-body leading-relaxed">
                          {step.desc}
                        </p>

                        {/* Tips for each step */}
                        {!step.done && (
                          <div
                            className="mt-2 flex items-start gap-2 text-xs text-slate-600 font-body"
                          >
                            <Zap
                              size={11}
                              className="text-yellow-500 flex-shrink-0 mt-0.5"
                            />
                            <span>
                              {globalIdx === 1
                                ? "Aim for 95%+ in board exams to maximise your options"
                                : globalIdx === 2
                                ? "Start preparation from Class 11 itself"
                                : globalIdx === 3
                                ? "CGPA above 7.5 opens doors to top companies"
                                : globalIdx === 4
                                ? "Build real projects — not just assignments"
                                : globalIdx === 5
                                ? "Apply early — good internships convert to jobs"
                                : "Network actively on LinkedIn during this phase"}
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Skills needed ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass p-6 rounded-2xl mb-6"
        >
          <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
            <Zap size={15} className="text-yellow-400" />
            Key Skills to Build Along the Way
          </h2>
          <div className="flex flex-wrap gap-2">
            {[...career.skills, ...career.missingSkills].map((skill) => (
              <span key={skill} className="badge text-xs">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── Top colleges ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="glass p-6 rounded-2xl mb-6"
        >
          <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
            <GraduationCap size={15} className="text-indigo-400" />
            Target Colleges
          </h2>
          <div className="flex flex-wrap gap-2">
            {career.topColleges.map((college, i) => (
              <div
                key={college}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-body text-slate-300"
                style={{
                  background: "rgba(15,23,42,0.6)",
                  border: "1px solid rgba(99,102,241,0.12)",
                }}
              >
                <span
                  className="w-4 h-4 rounded-full flex items-center justify-center text-xs font-display font-700"
                  style={{
                    background: "rgba(99,102,241,0.2)",
                    color: "#a5b4fc",
                  }}
                >
                  {i + 1}
                </span>
                {college}
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Certifications ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass p-6 rounded-2xl mb-8"
        >
          <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
            <Award size={15} className="text-indigo-400" />
            Recommended Certifications
          </h2>
          <div className="flex flex-wrap gap-2">
            {career.certifications.map((cert) => (
              <span
                key={cert}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-body"
                style={{
                  background: "rgba(168,85,247,0.08)",
                  border: "1px solid rgba(168,85,247,0.2)",
                  color: "#c084fc",
                }}
              >
                <Star size={10} className="text-yellow-400" />
                {cert}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── Motivational banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="relative rounded-2xl p-6 sm:p-8 mb-8 text-center overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(79,70,229,0.2), rgba(124,58,237,0.15), rgba(168,85,247,0.2))",
            border: "1px solid rgba(99,102,241,0.3)",
          }}
        >
          <div
            className="absolute top-0 left-1/4 right-1/4 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent)",
            }}
          />
          <div className="text-4xl mb-3">🚀</div>
          <h3
            className="font-display font-800 text-xl text-white mb-2"
            style={{ letterSpacing: "-0.02em" }}
          >
            Every Expert Was Once a Beginner
          </h3>
          <p className="text-slate-400 text-sm font-body max-w-lg mx-auto">
            This roadmap is your guide — not a strict rule. Focus on one step
            at a time, stay consistent, and you will reach your goal. The
            journey of a thousand miles begins with a single step.
          </p>
        </motion.div>

        {/* ── Bottom actions ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Link
            to={`/careers/${career.id}`}
            className="btn-secondary flex-1 justify-center py-3"
          >
            <BookOpen size={16} />
            Career Details
          </Link>
          <Link
            to="/compare"
            className="btn-secondary flex-1 justify-center py-3"
          >
            Compare Careers
          </Link>
          <Link
            to="/careers"
            className="btn-ghost flex-1 justify-center py-3"
          >
            <Sparkles size={16} />
            Explore More Careers
          </Link>
        </motion.div>
      </div>

      <Chatbot />
    </div>
  );
};

export default Roadmap;