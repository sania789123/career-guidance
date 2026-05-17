import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  Sparkles,
  Target,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { quizQuestions, calculateResult } from "../data/quizQuestions";
import toast from "react-hot-toast";

const Quiz = () => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(Array(quizQuestions.length).fill(null));
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [direction, setDirection] = useState(1);
  const { saveQuiz, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const question = quizQuestions[current];
  const progress = ((current) / quizQuestions.length) * 100;
  const isLast = current === quizQuestions.length - 1;

  const handleSelect = (option) => {
    setSelected(option);
  };

  const handleNext = () => {
    if (!selected) {
      toast.error("Please select an answer to continue");
      return;
    }
    const newAnswers = [...answers];
    newAnswers[current] = selected;
    setAnswers(newAnswers);

    if (isLast) {
      const res = calculateResult(newAnswers);
      setResult(res);
      if (isLoggedIn) {
        saveQuiz({
          recommendedStream: res.recommended,
          scores: res.scores,
          percentages: res.percentages,
        });
      }
      toast.success("Quiz complete! Here are your results 🎉");
    } else {
      setDirection(1);
      setCurrent((prev) => prev + 1);
      setSelected(answers[current + 1] || null);
    }
  };

  const handleBack = () => {
    if (current === 0) return;
    setDirection(-1);
    setCurrent((prev) => prev - 1);
    setSelected(answers[current - 1] || null);
  };

  const handleRestart = () => {
    setCurrent(0);
    setAnswers(Array(quizQuestions.length).fill(null));
    setSelected(null);
    setResult(null);
  };

  // ── Result Screen ────────────────────────────────────────────
  if (result) {
    const { recommended, percentages, detail } = result;
    return (
      <div className="page-wrapper px-4 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Orbs */}
          <div className="orb orb-indigo absolute" style={{ width: "400px", height: "400px", top: "10%", left: "-100px", opacity: 0.2 }} />
          <div className="orb orb-purple absolute" style={{ width: "300px", height: "300px", bottom: "10%", right: "-100px", opacity: 0.15 }} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Header */}
            <div className="text-center mb-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.6 }}
                className="text-6xl mb-4"
              >
                🎉
              </motion.div>
              <div className="flex justify-center mb-3">
                <span className="section-label">Quiz Complete</span>
              </div>
              <h1
                className="font-display font-800 text-4xl text-white mb-3"
                style={{ letterSpacing: "-0.02em" }}
              >
                Your Recommended Stream
              </h1>
              <p className="text-slate-400 font-body">
                Based on your answers, here is your personalised career path
              </p>
            </div>

            {/* Main result card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-strong p-8 rounded-2xl mb-6 text-center relative overflow-hidden"
            >
              {/* Top glow */}
              <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                style={{
                  background: `linear-gradient(90deg, transparent, ${detail.bgColor.replace("0.1", "0.8")}, transparent)`,
                }}
              />

              {/* Stream emoji */}
              <div className="text-7xl mb-4">{detail.emoji}</div>

              {/* Stream name */}
              <div
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl mb-4 font-display font-800 text-3xl`}
                style={{
                  background: detail.bgColor,
                  border: `2px solid ${detail.borderColor}`,
                  color: "#fff",
                }}
              >
                <span className={`bg-gradient-to-r ${detail.color} bg-clip-text text-transparent`}>
                  {detail.name}
                </span>
              </div>

              <p className="text-slate-300 font-display font-600 text-lg mb-2">
                {detail.fullName}
              </p>
              <p className="text-indigo-400 font-body text-sm italic mb-6">
                "{detail.tagline}"
              </p>
              <p className="text-slate-400 font-body text-sm max-w-lg mx-auto leading-relaxed">
                {detail.description}
              </p>
            </motion.div>

            {/* Score bars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass p-6 rounded-2xl mb-6"
            >
              <h3 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
                <Target size={16} className="text-indigo-400" />
                Stream Match Percentages
              </h3>
              <div className="flex flex-col gap-4">
                {Object.entries(percentages)
                  .sort(([, a], [, b]) => b - a)
                  .map(([stream, pct]) => (
                    <div key={stream}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-slate-300 font-display font-600">
                          {stream}
                        </span>
                        <span
                          className="text-sm font-display font-700"
                          style={{
                            color: stream === recommended ? "#a5b4fc" : "#64748b",
                          }}
                        >
                          {pct}%
                        </span>
                      </div>
                      <div className="progress-bar">
                        <motion.div
                          className="progress-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 1, delay: 0.4 }}
                          style={{
                            background:
                              stream === recommended
                                ? "linear-gradient(90deg, #4f46e5, #a855f7)"
                                : "rgba(99,102,241,0.3)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>

            {/* Top careers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass p-6 rounded-2xl mb-6"
            >
              <h3 className="font-display font-700 text-white text-sm mb-4 flex items-center gap-2">
                <TrendingUp size={16} className="text-indigo-400" />
                Top Career Options for You
              </h3>
              <div className="flex flex-wrap gap-2">
                {detail.topCareers.map((career) => (
                  <span key={career} className="badge">
                    {career}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
                <div className="text-center">
                  <p className="text-xs text-slate-500 mb-1">Entrance Exam</p>
                  <p className="text-sm font-display font-600 text-slate-200">
                    {detail.exam}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-500 mb-1">Avg Salary</p>
                  <p className="text-sm font-display font-600 text-emerald-400">
                    {detail.avgSalary}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-500 mb-1">Job Market</p>
                  <p className="text-sm font-display font-600 text-indigo-400">
                    {detail.jobMarket}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => navigate("/careers")}
                className="btn-primary flex-1 justify-center py-3"
              >
                <Brain size={18} />
                Explore Careers
                <ArrowRight size={16} />
              </button>
              {!isLoggedIn && (
                <button
                  onClick={() => navigate("/register")}
                  className="btn-secondary flex-1 justify-center py-3"
                >
                  <Sparkles size={16} />
                  Save My Results
                </button>
              )}
              {isLoggedIn && (
                <button
                  onClick={() => navigate("/dashboard")}
                  className="btn-secondary flex-1 justify-center py-3"
                >
                  View Dashboard
                  <ArrowRight size={16} />
                </button>
              )}
              <button
                onClick={handleRestart}
                className="btn-ghost flex-1 justify-center py-3"
              >
                Retake Quiz
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ── Quiz Screen ──────────────────────────────────────────────
  return (
    <div className="page-wrapper px-4 py-12 min-h-screen flex flex-col items-center">
      {/* Orbs */}
      <div className="orb orb-indigo absolute" style={{ width: "400px", height: "400px", top: "0px", right: "-100px", opacity: 0.15 }} />
      <div className="orb orb-purple absolute" style={{ width: "300px", height: "300px", bottom: "100px", left: "-100px", opacity: 0.1 }} />

      <div className="relative w-full max-w-2xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex justify-center mb-3">
            <span className="section-label">
              <Brain size={14} />
              AI Aptitude Quiz
            </span>
          </div>
          <h1
            className="font-display font-800 text-3xl text-white"
            style={{ letterSpacing: "-0.02em" }}
          >
            Find Your Perfect Stream
          </h1>
        </motion.div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-slate-500 font-body">
              Question {current + 1} of {quizQuestions.length}
            </span>
            <span className="text-xs text-indigo-400 font-display font-600">
              {Math.round(progress)}% complete
            </span>
          </div>
          <div className="progress-bar h-2">
            <motion.div
              className="progress-fill"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>

          {/* Step dots */}
          <div className="flex justify-between mt-3">
            {quizQuestions.map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  background:
                    i < current
                      ? "#6366f1"
                      : i === current
                      ? "#a855f7"
                      : "rgba(99,102,241,0.2)",
                  transform: i === current ? "scale(1.4)" : "scale(1)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Question card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: direction * 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -50 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="glass-strong p-8 rounded-2xl mb-6 relative overflow-hidden"
          >
            {/* Top glow */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent)",
              }}
            />

            {/* Emoji + Question */}
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">{question.emoji}</div>
              <h2
                className="font-display font-700 text-xl sm:text-2xl text-white leading-tight"
                style={{ letterSpacing: "-0.01em" }}
              >
                {question.question}
              </h2>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-3">
              {question.options.map((option, i) => {
                const isSelected = selected?.text === option.text;
                return (
                  <motion.button
                    key={i}
                    onClick={() => handleSelect(option)}
                    className="quiz-option text-left"
                    style={{
                      background: isSelected
                        ? "rgba(99,102,241,0.15)"
                        : "rgba(15,23,42,0.6)",
                      borderColor: isSelected
                        ? "#6366f1"
                        : "rgba(99,102,241,0.15)",
                      color: isSelected ? "#e0e7ff" : "#cbd5e1",
                      boxShadow: isSelected
                        ? "0 0 20px rgba(99,102,241,0.2)"
                        : "none",
                    }}
                    whileTap={{ scale: 0.99 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="flex items-center gap-3">
                      {/* Option letter */}
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-display font-700 flex-shrink-0 transition-all duration-200"
                        style={{
                          background: isSelected
                            ? "linear-gradient(135deg, #4f46e5, #7c3aed)"
                            : "rgba(99,102,241,0.1)",
                          color: isSelected ? "#fff" : "#6366f1",
                        }}
                      >
                        {isSelected ? (
                          <CheckCircle size={16} />
                        ) : (
                          String.fromCharCode(65 + i)
                        )}
                      </div>
                      <span className="font-body text-sm sm:text-base">
                        {option.text}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex gap-4">
          <button
            onClick={handleBack}
            disabled={current === 0}
            className="btn-secondary flex items-center gap-2 px-6 py-3"
            style={{
              opacity: current === 0 ? 0.4 : 1,
              cursor: current === 0 ? "not-allowed" : "pointer",
            }}
          >
            <ChevronLeft size={18} />
            Back
          </button>

          <motion.button
            onClick={handleNext}
            className="btn-primary flex-1 justify-center py-3 group"
            whileTap={{ scale: 0.98 }}
          >
            {isLast ? (
              <>
                <Sparkles size={18} />
                Get My Results
              </>
            ) : (
              <>
                Next Question
                <ChevronRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </>
            )}
          </motion.button>
        </div>

        {/* Skip note */}
        <p className="text-center text-slate-600 text-xs mt-4 font-body">
          Answer all {quizQuestions.length} questions for the most accurate result
        </p>
      </div>
    </div>
  );
};

export default Quiz;