import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitCompare,
  ChevronDown,
  ArrowRight,
  CheckCircle,
  XCircle,
  TrendingUp,
  DollarSign,
  Clock,
  Target,
  BarChart3,
  Star,
  Zap,
  Brain,
  Map,
} from "lucide-react";
import { careers } from "../data/careers";
import Chatbot from "../components/Chatbot";

const MetricRow = ({ label, valA, valB, higherIsBetter = true, isText = false }) => {
  let winnerA = false;
  let winnerB = false;

  if (!isText && typeof valA === "number" && typeof valB === "number") {
    if (higherIsBetter) {
      winnerA = valA > valB;
      winnerB = valB > valA;
    } else {
      winnerA = valA < valB;
      winnerB = valB < valA;
    }
  }

  return (
    <div
      className="grid grid-cols-3 gap-4 py-3 items-center"
      style={{ borderBottom: "1px solid rgba(99,102,241,0.08)" }}
    >
      <div
        className="text-center p-2 rounded-lg text-sm font-body"
        style={{
          color: winnerA ? "#a5b4fc" : "#94a3b8",
          background: winnerA ? "rgba(99,102,241,0.1)" : "transparent",
          fontWeight: winnerA ? 600 : 400,
        }}
      >
        {typeof valA === "number" ? `${valA}%` : valA}
        {winnerA && (
          <span className="ml-1 text-xs text-indigo-400">✓</span>
        )}
      </div>
      <div className="text-center text-xs text-slate-500 font-display font-600 uppercase tracking-wider px-2">
        {label}
      </div>
      <div
        className="text-center p-2 rounded-lg text-sm font-body"
        style={{
          color: winnerB ? "#a5b4fc" : "#94a3b8",
          background: winnerB ? "rgba(99,102,241,0.1)" : "transparent",
          fontWeight: winnerB ? 600 : 400,
        }}
      >
        {typeof valB === "number" ? `${valB}%` : valB}
        {winnerB && (
          <span className="ml-1 text-xs text-indigo-400">✓</span>
        )}
      </div>
    </div>
  );
};

const BarComparison = ({ label, valA, valB, colorA = "#6366f1", colorB = "#a855f7" }) => (
  <div className="mb-4">
    <p className="text-xs text-slate-500 font-display font-600 uppercase tracking-wider mb-2">
      {label}
    </p>
    <div className="grid grid-cols-2 gap-3">
      <div>
        <div className="flex justify-between text-xs mb-1">
          <span className="text-slate-400">Career A</span>
          <span style={{ color: colorA }} className="font-600">{valA}%</span>
        </div>
        <div className="progress-bar h-2">
          <motion.div
            className="h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${valA}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ background: `linear-gradient(90deg, ${colorA}99, ${colorA})` }}
          />
        </div>
      </div>
      <div>
        <div className="flex justify-between text-xs mb-1">
          <span className="text-slate-400">Career B</span>
          <span style={{ color: colorB }} className="font-600">{valB}%</span>
        </div>
        <div className="progress-bar h-2">
          <motion.div
            className="h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${valB}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
            style={{ background: `linear-gradient(90deg, ${colorB}99, ${colorB})` }}
          />
        </div>
      </div>
    </div>
  </div>
);

const CareerSelector = ({ value, onChange, label, excludeId }) => {
  const [open, setOpen] = useState(false);
  const selected = careers.find((c) => c.id === value);
  const options = careers.filter((c) => c.id !== excludeId);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 p-4 rounded-xl transition-all duration-200"
        style={{
          background: "rgba(15,23,42,0.8)",
          border: selected
            ? "1px solid rgba(99,102,241,0.35)"
            : "1px solid rgba(99,102,241,0.15)",
        }}
      >
        {selected ? (
          <>
            <span className="text-2xl">{selected.icon}</span>
            <div className="text-left flex-1">
              <p className="font-display font-700 text-white text-sm">
                {selected.title}
              </p>
              <p className="text-xs text-slate-500">{selected.stream} Stream</p>
            </div>
          </>
        ) : (
          <p className="text-slate-500 text-sm font-body flex-1 text-left">
            {label}
          </p>
        )}
        <ChevronDown
          size={16}
          className="text-slate-500 transition-transform duration-200 flex-shrink-0"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute z-20 w-full mt-2 glass-strong rounded-xl overflow-hidden"
            style={{
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              maxHeight: "280px",
              overflowY: "auto",
            }}
          >
            {options.map((career) => (
              <button
                key={career.id}
                onClick={() => {
                  onChange(career.id);
                  setOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-150 hover:bg-indigo-500/10"
                style={{
                  borderBottom: "1px solid rgba(99,102,241,0.08)",
                  background:
                    value === career.id
                      ? "rgba(99,102,241,0.1)"
                      : "transparent",
                }}
              >
                <span className="text-xl">{career.icon}</span>
                <div>
                  <p className="font-display font-600 text-white text-sm">
                    {career.title}
                  </p>
                  <p className="text-xs text-slate-500">{career.stream}</p>
                </div>
                {value === career.id && (
                  <CheckCircle
                    size={14}
                    className="text-indigo-400 ml-auto"
                  />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {open && (
        <div
          className="fixed inset-0 z-10"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
};

const CompareCareer = () => {
  const [searchParams] = useSearchParams();
  const [careerA, setCareerA] = useState(
    parseInt(searchParams.get("a")) || null
  );
  const [careerB, setCareerB] = useState(null);

  const a = careers.find((c) => c.id === careerA);
  const b = careers.find((c) => c.id === careerB);
  const canCompare = a && b;

  // Determine winner
  const getWinner = () => {
    if (!canCompare) return null;
    const scoreA =
      a.futureScope + a.jobSecurity + a.workLifeBalance + a.match;
    const scoreB =
      b.futureScope + b.jobSecurity + b.workLifeBalance + b.match;
    if (scoreA > scoreB) return "a";
    if (scoreB > scoreA) return "b";
    return "tie";
  };
  const winner = getWinner();

  return (
    <div className="page-wrapper px-4 py-10">
      {/* Orbs */}
      <div
        className="orb orb-indigo absolute"
        style={{
          width: "400px",
          height: "400px",
          top: "5%",
          left: "-100px",
          opacity: 0.12,
        }}
      />
      <div
        className="orb orb-purple absolute"
        style={{
          width: "350px",
          height: "350px",
          bottom: "10%",
          right: "-80px",
          opacity: 0.1,
        }}
      />

      <div className="max-w-5xl mx-auto relative">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="flex justify-center mb-3">
            <span className="section-label">
              <GitCompare size={14} />
              Career Comparison
            </span>
          </div>
          <h1
            className="font-display font-800 text-4xl text-white mb-3"
            style={{ letterSpacing: "-0.02em" }}
          >
            Compare{" "}
            <span className="gradient-text">Two Careers</span>
          </h1>
          <p className="text-slate-400 font-body max-w-lg mx-auto text-sm">
            Side-by-side comparison of salary, growth, difficulty, and future
            scope to help you make the right choice
          </p>
        </motion.div>

        {/* ── Career Selectors ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
        >
          <div>
            <p className="text-xs text-slate-500 font-display font-600 uppercase tracking-wider mb-2 ml-1">
              Career A
            </p>
            <CareerSelector
              value={careerA}
              onChange={setCareerA}
              label="Select first career..."
              excludeId={careerB}
            />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-display font-600 uppercase tracking-wider mb-2 ml-1">
              Career B
            </p>
            <CareerSelector
              value={careerB}
              onChange={setCareerB}
              label="Select second career..."
              excludeId={careerA}
            />
          </div>
        </motion.div>

        {/* ── Empty state ── */}
        {!canCompare && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">⚖️</div>
            <h3 className="font-display font-700 text-white text-xl mb-2">
              Select Two Careers to Compare
            </h3>
            <p className="text-slate-500 text-sm font-body max-w-sm mx-auto">
              Choose any two careers from the dropdowns above to see a
              detailed side-by-side comparison
            </p>
            <div className="flex flex-wrap gap-2 justify-center mt-6">
              {careers.slice(0, 4).map((c) => (
                <button
                  key={c.id}
                  onClick={() => (!careerA ? setCareerA(c.id) : setCareerB(c.id))}
                  className="badge hover:border-indigo-400/50 transition-colors cursor-pointer"
                >
                  {c.icon} {c.title}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Comparison Content ── */}
        {canCompare && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {/* Winner banner */}
            {winner && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-4 p-4 rounded-xl mb-6"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.1))",
                  border: "1px solid rgba(99,102,241,0.25)",
                }}
              >
                <Star size={18} className="text-yellow-400 flex-shrink-0" />
                {winner === "tie" ? (
                  <p className="text-slate-300 text-sm font-body">
                    Both careers score equally overall! Choose based on your
                    personal interests.
                  </p>
                ) : (
                  <p className="text-slate-300 text-sm font-body">
                    <span className="font-display font-700 text-white">
                      {winner === "a" ? a.title : b.title}
                    </span>{" "}
                    scores higher overall in future scope, job security, and
                    work-life balance.
                  </p>
                )}
              </motion.div>
            )}

            {/* ── Side by side hero ── */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {[a, b].map((career, idx) => (
                <motion.div
                  key={career.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-strong rounded-2xl overflow-hidden"
                  style={{
                    border:
                      (winner === "a" && idx === 0) ||
                      (winner === "b" && idx === 1)
                        ? "1px solid rgba(99,102,241,0.4)"
                        : undefined,
                    boxShadow:
                      (winner === "a" && idx === 0) ||
                      (winner === "b" && idx === 1)
                        ? "0 0 20px rgba(99,102,241,0.15)"
                        : undefined,
                  }}
                >
                  <div
                    className={`h-1.5 w-full bg-gradient-to-r ${career.color}`}
                  />

                  {(winner === "a" && idx === 0) ||
                  (winner === "b" && idx === 1) ? (
                    <div
                      className="px-4 py-1.5 flex items-center justify-center gap-1 text-xs font-display font-600"
                      style={{
                        background: "rgba(99,102,241,0.15)",
                        color: "#a5b4fc",
                        borderBottom: "1px solid rgba(99,102,241,0.15)",
                      }}
                    >
                      <Star size={10} className="text-yellow-400" />
                      Better Overall Score
                    </div>
                  ) : null}

                  <div className="p-4 text-center">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl bg-gradient-to-br ${career.color} mx-auto mb-3`}
                    >
                      {career.icon}
                    </div>
                    <h3 className="font-display font-700 text-white text-sm mb-1">
                      {career.title}
                    </h3>
                    <p className="text-slate-500 text-xs mb-3 font-body line-clamp-2">
                      {career.shortDesc}
                    </p>
                    <div className="flex flex-wrap gap-1 justify-center">
                      <span className="badge text-xs">{career.stream}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* ── Detailed Metrics Table ── */}
            <div className="glass p-6 rounded-2xl mb-6">
              <h2 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
                <BarChart3 size={15} className="text-indigo-400" />
                Detailed Comparison
              </h2>

              {/* Column headers */}
              <div
                className="grid grid-cols-3 gap-4 pb-3 mb-2"
                style={{ borderBottom: "1px solid rgba(99,102,241,0.15)" }}
              >
                <div className="text-center">
                  <span className="text-xs font-display font-700 text-indigo-400">
                    {a.icon} {a.title}
                  </span>
                </div>
                <div className="text-center text-xs text-slate-600">
                  Metric
                </div>
                <div className="text-center">
                  <span className="text-xs font-display font-700 text-purple-400">
                    {b.icon} {b.title}
                  </span>
                </div>
              </div>

              {/* Metric rows */}
              <MetricRow
                label="Salary"
                valA={a.salary}
                valB={b.salary}
                isText
              />
              <MetricRow
                label="Duration"
                valA={a.duration.split("(")[0].trim()}
                valB={b.duration.split("(")[0].trim()}
                isText
              />
              <MetricRow
                label="Demand"
                valA={a.demand}
                valB={b.demand}
                isText
              />
              <MetricRow
                label="Difficulty"
                valA={a.difficulty}
                valB={b.difficulty}
                isText
              />
              <MetricRow
                label="Growth"
                valA={a.growth}
                valB={b.growth}
                isText
              />
              <MetricRow
                label="Stream"
                valA={a.stream}
                valB={b.stream}
                isText
              />
              <MetricRow
                label="Match Score"
                valA={a.match}
                valB={b.match}
              />
            </div>

            {/* ── Visual bar comparisons ── */}
            <div className="glass p-6 rounded-2xl mb-6">
              <h2 className="font-display font-700 text-white text-sm mb-5 flex items-center gap-2">
                <TrendingUp size={15} className="text-indigo-400" />
                Visual Score Comparison
              </h2>
              <BarComparison
                label="Future Scope"
                valA={a.futureScope}
                valB={b.futureScope}
              />
              <BarComparison
                label="Job Security"
                valA={a.jobSecurity}
                valB={b.jobSecurity}
                colorA="#10b981"
                colorB="#06b6d4"
              />
              <BarComparison
                label="Work-Life Balance"
                valA={a.workLifeBalance}
                valB={b.workLifeBalance}
                colorA="#f59e0b"
                colorB="#f43f5e"
              />
              <BarComparison
                label="Match Score"
                valA={a.match}
                valB={b.match}
                colorA="#a855f7"
                colorB="#ec4899"
              />
            </div>

            {/* ── Skills comparison ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {[a, b].map((career, idx) => (
                <div key={career.id} className="glass p-5 rounded-2xl">
                  <h3 className="font-display font-700 text-white text-xs mb-3 flex items-center gap-2">
                    <Zap
                      size={13}
                      style={{ color: idx === 0 ? "#6366f1" : "#a855f7" }}
                    />
                    {career.title} — Key Skills
                  </h3>
                  <div className="flex flex-col gap-2">
                    {career.skills.slice(0, 4).map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-2 text-xs text-slate-400 font-body"
                      >
                        <CheckCircle
                          size={11}
                          className="text-emerald-400 flex-shrink-0"
                        />
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* ── Pros/cons ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[a, b].map((career, idx) => (
                <div key={career.id} className="glass p-5 rounded-2xl">
                  <h3 className="font-display font-700 text-white text-xs mb-3">
                    {career.icon} {career.title} — Highlights
                  </h3>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start gap-2 text-xs text-emerald-400 font-body">
                      <CheckCircle size={11} className="flex-shrink-0 mt-0.5" />
                      Salary: {career.salary}
                    </div>
                    <div className="flex items-start gap-2 text-xs text-emerald-400 font-body">
                      <CheckCircle size={11} className="flex-shrink-0 mt-0.5" />
                      {career.demand} job demand
                    </div>
                    <div className="flex items-start gap-2 text-xs text-emerald-400 font-body">
                      <CheckCircle size={11} className="flex-shrink-0 mt-0.5" />
                      {career.growth} career growth
                    </div>
                    <div className="flex items-start gap-2 text-xs text-yellow-400 font-body">
                      <XCircle size={11} className="flex-shrink-0 mt-0.5" />
                      Difficulty: {career.difficulty}
                    </div>
                    <div className="flex items-start gap-2 text-xs text-yellow-400 font-body">
                      <XCircle size={11} className="flex-shrink-0 mt-0.5" />
                      Work-life: {career.workLifeBalance}%
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Action buttons ── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Link
                to={`/careers/${a.id}`}
                className="btn-secondary justify-center py-2.5 text-xs"
              >
                {a.icon} {a.title}
                <ArrowRight size={12} />
              </Link>
              <Link
                to={`/careers/${b.id}`}
                className="btn-secondary justify-center py-2.5 text-xs"
              >
                {b.icon} {b.title}
                <ArrowRight size={12} />
              </Link>
              <Link
                to={`/roadmap/${a.id}`}
                className="btn-ghost justify-center py-2.5 text-xs"
              >
                <Map size={12} />
                {a.title} Roadmap
              </Link>
              <Link
                to={`/roadmap/${b.id}`}
                className="btn-ghost justify-center py-2.5 text-xs"
              >
                <Map size={12} />
                {b.title} Roadmap
              </Link>
            </div>
          </motion.div>
        )}

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center p-8 rounded-2xl"
          style={{
            background:
              "linear-gradient(135deg, rgba(79,70,229,0.12), rgba(124,58,237,0.08))",
            border: "1px solid rgba(99,102,241,0.2)",
          }}
        >
          <h3 className="font-display font-800 text-xl text-white mb-2">
            Still not sure which to choose?
          </h3>
          <p className="text-slate-400 text-sm mb-5 font-body">
            Take our AI quiz to get a personalised recommendation based on
            your interests
          </p>
          <Link to="/quiz" className="btn-primary px-8 py-3">
            <Brain size={18} />
            Take Free Quiz
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>

      <Chatbot />
    </div>
  );
};

export default CompareCareer;