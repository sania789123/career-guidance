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
  User,
  CheckCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const passwordStrength = (password) => {
  if (!password) return { score: 0, label: "", color: "" };
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (score <= 1) return { score, label: "Weak", color: "#f43f5e" };
  if (score <= 3) return { score, label: "Medium", color: "#f59e0b" };
  return { score, label: "Strong", color: "#10b981" };
};

const benefits = [
  "Free AI-powered career quiz",
  "Personalised stream recommendation",
  "Step-by-step career roadmaps",
  "Scholarship finder",
  "AI career chatbot 24/7",
];

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { register } = useAuth();
  const navigate = useNavigate();

  const strength = passwordStrength(form.password);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    else if (form.name.trim().length < 2)
      newErrors.name = "Name must be at least 2 characters";
    if (!form.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Enter a valid email address";
    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (!form.confirmPassword)
      newErrors.confirmPassword = "Please confirm your password";
    else if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const result = register(form.name.trim(), form.email, form.password);
    if (result.success) {
      toast.success("Account created! Welcome to CareerPath AI 🎉");
      navigate("/quiz");
    } else {
      toast.error(result.error || "Something went wrong");
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden"
      style={{ background: "#020617" }}
    >
      {/* Background orbs */}
      <div
        className="orb orb-purple absolute"
        style={{
          width: "500px",
          height: "500px",
          top: "-100px",
          right: "-150px",
          opacity: 0.2,
        }}
      />
      <div
        className="orb orb-indigo absolute"
        style={{
          width: "400px",
          height: "400px",
          bottom: "-100px",
          left: "-100px",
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

      <div className="relative w-full max-w-4xl flex flex-col lg:flex-row gap-10 items-center">
        {/* ── Left panel — benefits ── */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex flex-col gap-8 flex-1"
        >
          {/* Logo */}
          <Link to="/" className="inline-flex items-center gap-2">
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

          <div>
            <h2
              className="font-display font-800 text-4xl text-white mb-4 leading-tight"
              style={{ letterSpacing: "-0.03em" }}
            >
              Start Your
              <br />
              <span className="gradient-text">Career Journey</span>
              <br />
              Today — Free
            </h2>
            <p className="text-slate-400 font-body text-base leading-relaxed">
              Join students across India who are making smarter career
              decisions with AI-powered guidance.
            </p>
          </div>

          {/* Benefits list */}
          <div className="flex flex-col gap-3">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(99,102,241,0.2)" }}
                >
                  <CheckCircle size={14} className="text-indigo-400" />
                </div>
                <span className="text-slate-300 text-sm font-body">
                  {benefit}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Decorative card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass p-5 rounded-2xl"
            style={{ border: "1px solid rgba(99,102,241,0.2)" }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="text-2xl">🎯</div>
              <div>
                <p className="font-display font-700 text-white text-sm">
                  Quiz takes 2 minutes
                </p>
                <p className="text-slate-500 text-xs">
                  Get your stream recommendation instantly
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {["MPC", "BiPC", "MEC", "HEC"].map((s) => (
                <span key={s} className="badge text-xs">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* ── Right panel — form ── */}
        <div className="w-full lg:max-w-md flex-1">
          {/* Mobile logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden text-center mb-8"
          >
            <Link to="/" className="inline-flex items-center gap-2">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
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
            <h1 className="font-display font-800 text-2xl text-white mt-4">
              Create Free Account
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-strong p-8 rounded-2xl relative"
            style={{
              boxShadow:
                "0 25px 60px rgba(0,0,0,0.5), 0 0 40px rgba(99,102,241,0.08)",
            }}
          >
            {/* Top glow */}
            <div
              className="absolute top-0 left-1/4 right-1/4 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent)",
              }}
            />

            <div className="hidden lg:block mb-6">
              <h2
                className="font-display font-800 text-2xl text-white"
                style={{ letterSpacing: "-0.02em" }}
              >
                Create Account
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Free forever — no credit card needed
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-display font-600 text-slate-300 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="input-field pl-10"
                    style={{
                      borderColor: errors.name
                        ? "rgba(244,63,94,0.5)"
                        : undefined,
                    }}
                  />
                </div>
                {errors.name && (
                  <p className="text-rose-400 text-xs mt-1">{errors.name}</p>
                )}
              </div>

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
                    placeholder="Min. 6 characters"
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
                  <p className="text-rose-400 text-xs mt-1">
                    {errors.password}
                  </p>
                )}

                {/* Password strength */}
                {form.password && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className="h-1 flex-1 rounded-full transition-all duration-300"
                          style={{
                            background:
                              i <= strength.score
                                ? strength.color
                                : "rgba(99,102,241,0.1)",
                          }}
                        />
                      ))}
                    </div>
                    <p
                      className="text-xs"
                      style={{ color: strength.color }}
                    >
                      {strength.label} password
                    </p>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-display font-600 text-slate-300 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                  <input
                    type={showConfirm ? "text" : "password"}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter password"
                    className="input-field pl-10 pr-10"
                    style={{
                      borderColor: errors.confirmPassword
                        ? "rgba(244,63,94,0.5)"
                        : form.confirmPassword &&
                          form.password === form.confirmPassword
                        ? "rgba(16,185,129,0.5)"
                        : undefined,
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-rose-400 text-xs mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
                {form.confirmPassword &&
                  form.password === form.confirmPassword && (
                    <p className="text-emerald-400 text-xs mt-1 flex items-center gap-1">
                      <CheckCircle size={12} />
                      Passwords match
                    </p>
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
                    <Sparkles size={16} />
                    Create Account & Take Quiz
                    <ArrowRight size={16} />
                  </>
                )}
              </motion.button>
            </form>

            {/* Login link */}
            <div className="mt-6 text-center">
              <span className="text-slate-500 text-sm">
                Already have an account?{" "}
              </span>
              <Link
                to="/login"
                className="text-indigo-400 hover:text-indigo-300 text-sm font-display font-600 transition-colors"
              >
                Login here
              </Link>
            </div>
          </motion.div>

          {/* Back to home */}
          <div className="text-center mt-6">
            <Link
              to="/"
              className="text-slate-600 text-sm hover:text-indigo-400 transition-colors"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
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

export default Register;