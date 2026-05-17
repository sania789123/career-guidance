import { Link } from "react-router-dom";
import {
  Sparkles,
  Mail,
  Heart,
  ArrowUpRight,
  Brain,
  BookOpen,
} from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "Take Career Quiz", path: "/quiz" },
    { label: "Career Explorer", path: "/careers" },
    { label: "Compare Careers", path: "/compare" },
    { label: "Scholarships", path: "/scholarships" },
    { label: "Dashboard", path: "/dashboard" },
  ],
  Resources: [
    { label: "Resume Tips", path: "#resume-tips" },
    { label: "LinkedIn Guide", path: "#linkedin" },
    { label: "Portfolio Tips", path: "#portfolio" },
    { label: "Success Stories", path: "#success" },
    { label: "Parent Guidance", path: "#parents" },
  ],
  Streams: [
    { label: "MPC — Engineering", path: "/careers?stream=MPC" },
    { label: "BiPC — Medicine", path: "/careers?stream=BiPC" },
    { label: "MEC — Commerce", path: "/careers?stream=MEC" },
    { label: "HEC — Civil Services", path: "/careers?stream=HEC" },
  ],
};

const stats = [
  { value: "8+", label: "Career Paths" },
  { value: "10+", label: "Scholarships" },
  { value: "4", label: "Streams Covered" },
  { value: "AI", label: "Powered Guidance" },
];

const Footer = () => {
  return (
    <footer
      className="relative mt-20 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #020617 0%, #0a0f1e 50%, #020617 100%)",
        borderTop: "1px solid rgba(99,102,241,0.1)",
      }}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">

        {/* CTA Banner */}
        <div
          className="mb-16 p-8 sm:p-12 text-center rounded-2xl relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(79,70,229,0.15), rgba(124,58,237,0.1), rgba(168,85,247,0.15))",
            border: "1px solid rgba(99,102,241,0.25)",
          }}
        >
          <div
            className="absolute top-0 left-1/4 right-1/4 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent)",
            }}
          />

          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles size={18} className="text-indigo-400" />
            <span className="text-slate-200 text-sm">Start Your Journey</span>
            <Sparkles size={18} className="text-purple-400" />
          </div>

          <h2 className="text-3xl sm:text-4xl text-white font-bold mb-4">
            Find Your <span className="text-indigo-400">Perfect Career Path</span>
            <br />After 10th Grade
          </h2>

          <p className="text-slate-400 max-w-xl mx-auto mb-8 text-sm">
            Take our AI-powered aptitude quiz and get personalised stream recommendations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Link to="/quiz" className="px-6 py-3 bg-indigo-600 text-white rounded-lg flex items-center justify-center gap-2">
              <Brain size={18} />
              Take Free Quiz
            </Link>

            <Link to="/careers" className="px-6 py-3 border border-indigo-500 text-white rounded-lg flex items-center justify-center gap-2">
              <BookOpen size={18} />
              Explore Careers
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-bold text-indigo-400">{value}</div>
                <div className="text-xs text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Sparkles className="text-indigo-400" />
              <span className="text-xl font-bold text-white">
                CareerPath AI
              </span>
            </Link>

            <p className="text-slate-500 text-sm mb-6">
              AI-powered career guidance for students after 10th grade.
            </p>

            {/* Socials (NO LUCIDE ISSUES — SAFE VERSION) */}
            <div className="flex gap-3">
              {[
                { emoji: "🐙", label: "GitHub", href: "#" },
                { emoji: "🐦", label: "Twitter", href: "#" },
                { emoji: "📸", label: "Instagram", href: "#" },
                { emoji: "✉️", label: "Email", href: "#" },
              ].map(({ emoji, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg text-base transition hover:scale-110"
                  style={{
                    background: "rgba(99,102,241,0.1)",
                    border: "1px solid rgba(99,102,241,0.2)",
                  }}
                >
                  {emoji}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-slate-200 font-semibold mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map(({ label, path }) => (
                  <li key={label}>
                    <Link
                      to={path}
                      className="text-slate-500 hover:text-indigo-400 text-sm flex items-center gap-2"
                    >
                      {label}
                      <ArrowUpRight size={12} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-indigo-500/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-600">
          <p>2025 CareerPath AI. Built for students across India.</p>

          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart size={12} className="text-rose-500 fill-rose-500" />
          </div>

          <div className="flex gap-4">
            <Link to="#">Privacy Policy</Link>
            <Link to="#">Terms</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;