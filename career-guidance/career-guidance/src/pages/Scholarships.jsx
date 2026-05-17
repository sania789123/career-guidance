import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GraduationCap, Search, X, Brain, ArrowRight, Sparkles, DollarSign, Calendar, Users, ExternalLink, Star, Filter, ChevronRight } from "lucide-react";
import { scholarships, scholarshipCategories } from "../data/scholarships";
import Chatbot from "../components/Chatbot";

const Scholarships = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedStream, setSelectedStream] = useState("All");
  const streams = ["All", "MPC", "BiPC", "MEC", "HEC"];

  const filtered = scholarships.filter((s) => {
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.provider.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === "all" || s.category === activeCategory;
    const matchStream = selectedStream === "All" || s.stream.includes(selectedStream);
    return matchSearch && matchCategory && matchStream;
  });

  return (
    <div className="page-wrapper px-4 py-10">
      <div className="orb orb-indigo absolute" style={{ width: "400px", height: "400px", top: "5%", right: "-100px", opacity: 0.12 }} />

      <div className="max-w-6xl mx-auto relative">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="flex justify-center mb-3">
            <span className="section-label"><GraduationCap size={14} /> Scholarship Finder</span>
          </div>
          <h1 className="font-display font-800 text-4xl text-white mb-3" style={{ letterSpacing: "-0.02em" }}>
            Find Your <span className="gradient-text">Scholarship</span>
          </h1>
          <p className="text-slate-400 font-body max-w-xl mx-auto text-sm">
            Discover government and private scholarships with deadlines and application guides
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: GraduationCap, value: scholarships.length + "+", label: "Scholarships", color: "#6366f1" },
            { icon: DollarSign, value: "80,000", label: "Max Amount/Year", color: "#10b981" },
            { icon: Users, value: "All Streams", label: "Coverage", color: "#a855f7" },
          ].map(({ icon: Icon, value, label, color }) => (
            <div key={label} className="glass p-4 rounded-xl text-center">
              <Icon size={18} className="mx-auto mb-2" style={{ color }} />
              <p className="font-display font-800 text-lg" style={{ color }}>{value}</p>
              <p className="text-slate-500 text-xs">{label}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search scholarships..."
            className="input-field pl-10 w-full"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
              <X size={14} />
            </button>
          )}
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          {scholarshipCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-display font-600 transition-all duration-200"
              style={{
                background: activeCategory === cat.id ? "linear-gradient(135deg, #4f46e5, #7c3aed)" : "rgba(99,102,241,0.08)",
                border: activeCategory === cat.id ? "none" : "1px solid rgba(99,102,241,0.15)",
                color: activeCategory === cat.id ? "#fff" : "#94a3b8",
              }}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        {/* Stream filters */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          <span className="text-xs text-slate-500 flex items-center gap-1"><Filter size={11} /> Stream:</span>
          {streams.map((stream) => (
            <button
              key={stream}
              onClick={() => setSelectedStream(stream)}
              className="px-3 py-1 rounded-full text-xs font-display font-600 transition-all duration-200"
              style={{
                background: selectedStream === stream ? "rgba(99,102,241,0.2)" : "transparent",
                border: selectedStream === stream ? "1px solid rgba(99,102,241,0.4)" : "1px solid rgba(99,102,241,0.1)",
                color: selectedStream === stream ? "#a5b4fc" : "#64748b",
              }}
            >
              {stream}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="text-slate-500 text-sm mb-4">
          Showing <span className="text-slate-300 font-600">{filtered.length}</span> scholarships
        </p>

        {/* Cards */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🎓</div>
            <p className="text-slate-500 text-sm">No scholarships found. Try clearing filters.</p>
            <button onClick={() => { setSearch(""); setActiveCategory("all"); setSelectedStream("All"); }} className="btn-secondary mt-4">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="glass rounded-2xl overflow-hidden flex flex-col"
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${s.color}`} />
                <div className="p-5 flex flex-col flex-1">

                  {/* Card header */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: "rgba(99,102,241,0.15)" }}>
                      {s.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-700 text-white text-sm leading-tight mb-1 line-clamp-2">{s.title}</h3>
                      <p className="text-slate-500 text-xs truncate">{s.provider}</p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex flex-col gap-1.5 mb-3">
                    <div className="flex items-center gap-2">
                      <DollarSign size={11} className="text-emerald-400" />
                      <span className="text-xs text-emerald-400 font-600">{s.amount}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={11} className="text-yellow-400" />
                      <span className="text-xs text-slate-400">Deadline: {s.deadline}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={11} className="text-indigo-400" />
                      <span className="text-xs text-slate-400 line-clamp-1">{s.eligibility}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {s.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="badge text-xs">{tag}</span>
                    ))}
                  </div>

                  {/* Requirements */}
                  <div className="mb-3">
                    <p className="text-xs text-slate-600 font-600 uppercase tracking-wider mb-1">Requirements</p>
                    {s.requirements.slice(0, 2).map((req, idx) => (
                      <div key={idx} className="flex items-start gap-1 text-xs text-slate-500 mb-1">
                        <ChevronRight size={10} className="text-indigo-400 flex-shrink-0 mt-0.5" />
                        {req}
                      </div>
                    ))}
                  </div>

                  {/* Steps */}
                  <div className="mb-4">
                    <p className="text-xs text-slate-600 font-600 uppercase tracking-wider mb-1">How to Apply</p>
                    {s.steps.slice(0, 2).map((step, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-500 mb-1">
                        <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 font-700" style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", fontSize: "9px" }}>
                          {idx + 1}
                        </span>
                        {step}
                      </div>
                    ))}
                  </div>

                  {/* Apply button */}
                  <div className="mt-auto">
                    <a href={s.link} target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center py-2.5 text-sm">
                      <ExternalLink size={14} />
                      Apply Now
                      <ArrowRight size={13} />
                    </a>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Tips */}
        <div className="mt-16 glass p-6 rounded-2xl">
          <div className="flex items-center gap-2 mb-4">
            <Star size={18} className="text-yellow-400" />
            <h2 className="font-display font-700 text-white text-base">Tips to Win Scholarships</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { emoji: "📅", tip: "Apply early — many scholarships close weeks before the official deadline" },
              { emoji: "📄", tip: "Keep documents ready: Aadhaar, income certificate, marksheets, bank details" },
              { emoji: "✍️", tip: "Write a strong personal statement explaining your goals and financial need" },
              { emoji: "🔄", tip: "Apply to multiple scholarships — there is no limit on applications" },
              { emoji: "📱", tip: "Set reminders for deadlines — missing by one day means waiting another year" },
              { emoji: "🏫", tip: "Ask your school counsellor about local scholarships not listed online" },
            ].map(({ emoji, tip }) => (
              <div key={tip} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.1)" }}>
                <span className="text-xl flex-shrink-0">{emoji}</span>
                <p className="text-slate-400 text-xs leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center p-8 rounded-2xl" style={{ background: "linear-gradient(135deg, rgba(79,70,229,0.12), rgba(124,58,237,0.08))", border: "1px solid rgba(99,102,241,0.2)" }}>
          <Sparkles size={24} className="text-indigo-400 mx-auto mb-3" />
          <h3 className="font-display font-800 text-xl text-white mb-2">Know Your Stream First</h3>
          <p className="text-slate-400 text-sm mb-5">Take our quiz to find your stream then filter scholarships for your path</p>
          <Link to="/quiz" className="btn-primary px-8 py-3">
            <Brain size={18} />
            Take Free Quiz
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
      <Chatbot />
    </div>
  );
};

export default Scholarships;