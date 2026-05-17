import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  Brain,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!form.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const result = login(form.email, form.password);
    if (result.success) {
      toast.success("Welcome back! 🎉");
      navigate("/dashboard");
    } else {
      toast.error(result.error);
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  // Demo login
  const handleDemo = () => {
    setForm({ email: "demo@careerpath.ai", password: "demo123" });
    toast("Demo credentials filled! Click Login.", { icon: "💡" });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden"
      style={{ background: "#020617" }}
    >
      {/* Background orbs */}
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

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <Link to="/" className="inline-flex items-center gap-2 group mb-6">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                boxShadow: "0 0 20px rgba(99,102,241,0.4)",
              }}
            >
              <Sparkles size={20} className="text-white" />
            </div>
            <span
              className="font-display font-800 text-xl gradient-text"
              style={{ letterSpacing: "-0.02em" }}
            >
              CareerPath AI
            </span>
          </Link>
          <h1
            className="font-display font-800 text-3xl text-white mb-2"
            style={{ letterSpacing: "-0.02em" }}
          >
            Welcome Back
          </h1>
          <p className="text-slate-400 text-sm font-body">
            Login to continue your career journey
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-strong p-8 rounded-2xl"
          style={{
            boxShadow:
              "0 25px 60px rgba(0,0,0,0.5), 0 0 40px rgba(99,102,241,0.08)",
          }}
        >
          {/* Top glow line */}
          <div
            className="absolute top-0 left-1/4 right-1/4 h-px rounded-full"
            style={{
              background:
                "linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent)",
            }}
          />

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-display font-600 text-slate-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="input-field pl-10"
                  style={{
                    borderColor: errors.email
                      ? "rgba(244,63,94,0.5)"
                      : undefined,
                  }}
                />
              </div>
              {errors.email && (
                <p className="text-rose-400 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-display font-600 text-slate-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="input-field pl-10 pr-10"
                  style={{
                    borderColor: errors.password
                      ? "rgba(244,63,94,0.5)"
                      : undefined,
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-rose-400 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3 text-base mt-2"
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <div
                  className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white"
                  style={{ animation: "spin 0.8s linear infinite" }}
                />
              ) : (
                <>
                  Login to Dashboard
                  <ArrowRight size={16} />
                </>
              )}
            </motion.button>

            {/* Demo button */}
            <button
              type="button"
              onClick={handleDemo}
              className="w-full py-2.5 rounded-xl text-sm font-body transition-all duration-200 text-slate-400 hover:text-slate-200"
              style={{
                background: "rgba(99,102,241,0.05)",
                border: "1px solid rgba(99,102,241,0.1)",
              }}
            >
              <Brain size={14} className="inline mr-2" />
              Use Demo Account
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div
              className="flex-1 h-px"
              style={{ background: "rgba(99,102,241,0.15)" }}
            />
            <span className="text-slate-600 text-xs">New here?</span>
            <div
              className="flex-1 h-px"
              style={{ background: "rgba(99,102,241,0.15)" }}
            />
          </div>

          {/* Register link */}
          <Link
            to="/register"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-body transition-all duration-200"
            style={{
              background: "rgba(99,102,241,0.08)",
              border: "1px solid rgba(99,102,241,0.2)",
              color: "#a5b4fc",
            }}
          >
            <Sparkles size={14} />
            Create Free Account
          </Link>
        </motion.div>

        {/* Back to home */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-6"
        >
          <Link
            to="/"
            className="text-slate-600 text-sm hover:text-indigo-400 transition-colors"
          >
            ← Back to Home
          </Link>
        </motion.div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Login;