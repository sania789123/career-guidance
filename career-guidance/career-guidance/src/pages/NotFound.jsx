import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  Brain,
  ArrowRight,
  BookOpen,
  Sparkles,
} from "lucide-react";

const NotFound = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: "#020617" }}
    >
      {/* Orbs */}
      <div
        className="orb orb-indigo absolute"
        style={{
          width: "500px",
          height: "500px",
          top: "-100px",
          left: "-150px",
          opacity: 0.2,
        }}
      />
      <div
        className="orb orb-purple absolute"
        style={{
          width: "400px",
          height: "400px",
          bottom: "-100px",
          right: "-100px",
          opacity: 0.15,
        }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative text-center max-w-lg">
        {/* 404 number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="relative mb-6"
        >
          <div
            className="font-display font-800 text-[160px] sm:text-[200px] leading-none"
            style={{
              background:
                "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.1))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.05em",
              lineHeight: 1,
            }}
          >
            404
          </div>
          {/* Floating emoji */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center text-6xl"
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            🚀
          </motion.div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex justify-center mb-4">
            <span className="section-label">Page Not Found</span>
          </div>
          <h1
            className="font-display font-800 text-3xl sm:text-4xl text-white mb-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            Lost in Space?
            <br />
            <span className="gradient-text">Let's Get You Back</span>
          </h1>
          <p className="text-slate-400 font-body text-base mb-10 leading-relaxed">
            The page you're looking for doesn't exist or has been moved.
            Don't worry — your career journey continues on the right path!
          </p>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
        >
          <Link
            to="/"
            className="btn-primary text-base px-8 py-3 group"
          >
            <Home size={18} />
            Go Home
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
          <Link
            to="/quiz"
            className="btn-secondary text-base px-8 py-3"
          >
            <Brain size={18} />
            Take Quiz
          </Link>
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {[
            { label: "Explore Careers", path: "/careers", icon: BookOpen },
            { label: "Dashboard", path: "/dashboard", icon: Sparkles },
            { label: "Scholarships", path: "/scholarships", icon: Sparkles },
          ].map(({ label, path, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-body transition-all duration-200"
              style={{
                background: "rgba(99,102,241,0.08)",
                border: "1px solid rgba(99,102,241,0.15)",
                color: "#94a3b8",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#a5b4fc";
                e.currentTarget.style.borderColor =
                  "rgba(99,102,241,0.35)";
                e.currentTarget.style.background =
                  "rgba(99,102,241,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#94a3b8";
                e.currentTarget.style.borderColor =
                  "rgba(99,102,241,0.15)";
                e.currentTarget.style.background =
                  "rgba(99,102,241,0.08)";
              }}
            >
              <Icon size={13} />
              {label}
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;