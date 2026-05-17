import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  TrendingUp,
  Star,
  ArrowRight,
  Brain,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { careers, streams } from "../data/careers";
import Chatbot from "../components/Chatbot";
import toast from "react-hot-toast";

const sortOptions = [
  { value: "match", label: "Best Match" },
  { value: "salary", label: "Highest Salary" },
  { value: "demand", label: "Job Demand" },
  { value: "name", label: "A to Z" },
];

const CareerRecommendations = () => {
  const { user, isLoggedIn, saveCareer, quizResult } = useAuth();
  const [search, setSearch] = useState("");
  const [selectedStream, setSelectedStream] = useState("All");
  const [sortBy, setSortBy] = useState("match");
  const [showFilters, setShowFilters] = useState(false);

  const savedIds = user?.savedCareers?.map((c) => c.id) || [];

  const handleSave = (e, career) => {
    e.preventDefault();
    if (!isLoggedIn) {
      toast.error("Please login to save careers!");
      return;
    }
    const result = saveCareer(career);
    const isSaved = savedIds.includes(career.id);
    toast.success(isSaved ? "Career removed from saved" : "Career saved! ⭐");
  };

  // Filter + sort careers
  const filtered = careers
    .filter((c) => {
      const matchSearch =
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.category.toLowerCase().includes(search.toLowerCase()) ||
        c.stream.toLowerCase().includes(search.toLowerCase());
      const matchStream =
        selectedStream === "All" || c.stream === selectedStream;
      return matchSearch && matchStream;
    })
    .sort((a, b) => {
      if (sortBy === "match") return b.match - a.match;
      if (sortBy === "salary")
        return (
          parseInt(b.salary.replace(/[^0-9]/g, "")) -
          parseInt(a.salary.replace(/[^0-9]/g, ""))
        );
      if (sortBy === "name") return a.title.localeCompare(b.title);
      return 0;
    });

  const streamFilters = ["All", ...streams.map((s) => s.id)];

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

      <div className="max-w-6xl mx-auto relative">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="flex justify-center mb-3">
            <span className="section-label">
              <Brain size={14} />
              Career Explorer
            </span>
          </div>
          <h1
            className="font-display font-800 text-4xl text-white mb-3"
            style={{ letterSpacing: "-0.02em" }}
          >
            Explore{" "}
            <span className="gradient-text">Career Paths</span>
          </h1>
          <p className="text-slate-400 font-body max-w-xl mx-auto">
            {quizResult
              ? `Showing careers best suited for your ${quizResult.recommended} stream — plus all other options`
              : "Browse all career paths and find the one that excites you most"}
          </p>
        </motion.div>

        {/* ── Quiz recommendation banner ── */}
        {quizResult && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 p-4 rounded-xl mb-6"
            style={{
              background:
                "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(168,85,247,0.08))",
              border: "1px solid rgba(99,102,241,0.25)",
            }}
          >
            <Sparkles size={18} className="text-indigo-400 flex-shrink-0" />
            <p className="text-slate-300 text-sm font-body flex-1">
              Based on your quiz, we recommend{" "}
              <span className="text-indigo-400 font-display font-700">
                {quizResult.recommended}
              </span>{" "}
              stream careers for you.
            </p>
            <button
              onClick={() =>
                setSelectedStream(
                  selectedStream === quizResult.recommended
                    ? "All"
                    : quizResult.recommended
                )
              }
              className="btn-secondary text-xs py-1.5 px-3 flex-shrink-0"
            >
              {selectedStream === quizResult.recommended
                ? "Show All"
                : `Filter ${quizResult.recommended}`}
            </button>
          </motion.div>
        )}

        {/* ── Search + Filter bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col sm:flex-row gap-3 mb-6"
        >
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search careers, streams, categories..."
              className="input-field pl-10 w-full"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field w-full sm:w-44 cursor-pointer"
            style={{ paddingLeft: "12px" }}
          >
            {sortOptions.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                style={{ background: "#0f172a" }}
              >
                {opt.label}
              </option>
            ))}
          </select>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary flex items-center gap-2 px-4 flex-shrink-0"
            style={{
              borderColor: showFilters
                ? "rgba(99,102,241,0.5)"
                : undefined,
            }}
          >
            <SlidersHorizontal size={15} />
            Filters
            {selectedStream !== "All" && (
              <span
                className="w-5 h-5 rounded-full text-xs flex items-center justify-center"
                style={{ background: "#4f46e5", color: "#fff" }}
              >
                1
              </span>
            )}
          </button>
        </motion.div>

        {/* ── Stream filter pills ── */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-wrap gap-2 mb-6 p-4 rounded-xl"
            style={{
              background: "rgba(15,23,42,0.5)",
              border: "1px solid rgba(99,102,241,0.12)",
            }}
          >
            <span className="flex items-center gap-1 text-xs text-slate-500 mr-2">
              <Filter size={12} />
              Stream:
            </span>
            {streamFilters.map((stream) => (
              <button
                key={stream}
                onClick={() => setSelectedStream(stream)}
                className="px-4 py-1.5 rounded-full text-xs font-display font-600 transition-all duration-200"
                style={{
                  background:
                    selectedStream === stream
                      ? "linear-gradient(135deg, #4f46e5, #7c3aed)"
                      : "rgba(99,102,241,0.08)",
                  border:
                    selectedStream === stream
                      ? "none"
                      : "1px solid rgba(99,102,241,0.15)",
                  color:
                    selectedStream === stream ? "#fff" : "#94a3b8",
                  boxShadow:
                    selectedStream === stream
                      ? "0 4px 15px rgba(99,102,241,0.3)"
                      : "none",
                }}
              >
                {stream === "All"
                  ? "All Streams"
                  : streams.find((s) => s.id === stream)
                  ? `${streams.find((s) => s.id === stream).icon} ${stream}`
                  : stream}
              </button>
            ))}
          </motion.div>
        )}

        {/* ── Results count ── */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-slate-500 text-sm font-body">
            Showing{" "}
            <span className="text-slate-300 font-600">{filtered.length}</span>{" "}
            career{filtered.length !== 1 ? "s" : ""}
            {selectedStream !== "All" && (
              <span className="text-indigo-400"> in {selectedStream}</span>
            )}
          </p>
          {selectedStream !== "All" && (
            <button
              onClick={() => setSelectedStream("All")}
              className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1"
            >
              Clear filter <X size={12} />
            </button>
          )}
        </div>

        {/* ── Career Cards Grid ── */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-display font-700 text-white text-lg mb-2">
              No careers found
            </h3>
            <p className="text-slate-500 text-sm mb-4">
              Try a different search term or clear your filters
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedStream("All");
              }}
              className="btn-secondary"
            >
              Clear All Filters
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((career, i) => {
              const isSaved = savedIds.includes(career.id);
              return (
                <motion.div
                  key={career.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    to={`/careers/${career.id}`}
                    className="block glass h-full rounded-2xl overflow-hidden group transition-all duration-300 hover:border-indigo-500/30"
                    style={{ position: "relative" }}
                  >
                    {/* Top gradient bar */}
                    <div
                      className={`h-1.5 w-full bg-gradient-to-r ${career.color}`}
                    />

                    <div className="p-5">
                      {/* Header row */}
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-br ${career.color}`}
                        >
                          {career.icon}
                        </div>
                        <button
                          onClick={(e) => handleSave(e, career)}
                          className="p-1.5 rounded-lg transition-all duration-200 hover:scale-110"
                          style={{
                            color: isSaved ? "#f59e0b" : "#475569",
                          }}
                          title={isSaved ? "Remove from saved" : "Save career"}
                        >
                          {isSaved ? (
                            <BookmarkCheck size={18} />
                          ) : (
                            <Bookmark size={18} />
                          )}
                        </button>
                      </div>

                      {/* Title */}
                      <h3 className="font-display font-700 text-white text-sm mb-1 group-hover:text-indigo-300 transition-colors">
                        {career.title}
                      </h3>

                      {/* Short desc */}
                      <p className="text-slate-500 text-xs font-body leading-relaxed mb-4 line-clamp-2">
                        {career.shortDesc}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        <span className="badge text-xs">{career.stream}</span>
                        <span className="badge-green text-xs badge">
                          {career.demand}
                        </span>
                      </div>

                      {/* Match bar */}
                      <div className="mb-4">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-600">Match Score</span>
                          <span className="text-indigo-400 font-600">
                            {career.match}%
                          </span>
                        </div>
                        <div className="progress-bar h-1.5">
                          <motion.div
                            className="progress-fill"
                            initial={{ width: 0 }}
                            animate={{ width: `${career.match}%` }}
                            transition={{ duration: 1, delay: i * 0.06 }}
                          />
                        </div>
                      </div>

                      {/* Salary + CTA */}
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-slate-600">Salary</p>
                          <p className="text-xs text-emerald-400 font-display font-600">
                            {career.salary}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-indigo-400 group-hover:gap-2 transition-all">
                          <span>Explore</span>
                          <ArrowRight size={12} />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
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
          <Star size={24} className="text-yellow-400 mx-auto mb-3" />
          <h3 className="font-display font-800 text-xl text-white mb-2">
            Not sure which career suits you?
          </h3>
          <p className="text-slate-400 text-sm mb-5 font-body">
            Take our AI quiz and get personalised career recommendations in 2
            minutes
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

export default CareerRecommendations;