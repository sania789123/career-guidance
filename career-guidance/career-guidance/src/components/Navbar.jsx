import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  LayoutDashboard,
  Brain,
  BookOpen,
  GraduationCap,
  GitCompare,
  User,
  LogOut,
  Menu,
  X,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const navLinks = [
  { label: "Home", path: "/", icon: Home },
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard, protected: true },
  { label: "Careers", path: "/careers", icon: Brain },
  { label: "Compare", path: "/compare", icon: GitCompare },
  { label: "Scholarships", path: "/scholarships", icon: GraduationCap },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, isLoggedIn, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Detect scroll for navbar background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate("/");
  };

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(2, 6, 23, 0.92)"
            : "rgba(2, 6, 23, 0.5)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: scrolled
            ? "1px solid rgba(99,102,241,0.15)"
            : "1px solid transparent",
          boxShadow: scrolled
            ? "0 4px 30px rgba(0,0,0,0.3)"
            : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* ── Logo ── */}
            <Link to="/" className="flex items-center gap-2 group">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                  boxShadow: "0 0 15px rgba(99,102,241,0.5)",
                }}
              >
                <Sparkles size={16} className="text-white" />
              </div>
              <span
                className="font-display font-800 text-lg gradient-text hidden sm:block"
                style={{ letterSpacing: "-0.02em" }}
              >
                CareerPath AI
              </span>
            </Link>

            {/* ── Desktop Nav Links ── */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ label, path, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className="relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-body transition-all duration-200"
                  style={{
                    color: isActive(path) ? "#a5b4fc" : "#94a3b8",
                    background: isActive(path)
                      ? "rgba(99,102,241,0.12)"
                      : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive(path)) {
                      e.currentTarget.style.color = "#e2e8f0";
                      e.currentTarget.style.background =
                        "rgba(99,102,241,0.08)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(path)) {
                      e.currentTarget.style.color = "#94a3b8";
                      e.currentTarget.style.background = "transparent";
                    }
                  }}
                >
                  <Icon size={15} />
                  {label}
                  {/* Active indicator dot */}
                  {isActive(path) && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-1/2 w-1 h-1 rounded-full bg-indigo-400"
                      style={{ transform: "translateX(-50%)" }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* ── Right Side ── */}
            <div className="flex items-center gap-3">
              {isLoggedIn ? (
                <>
                  {/* Take Quiz button */}
                  <Link
                    to="/quiz"
                    className="hidden sm:flex btn-primary text-sm py-2 px-4"
                  >
                    <Brain size={15} />
                    Take Quiz
                  </Link>

                  {/* User menu */}
                  <div className="relative">
                    <button
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200"
                      style={{
                        background: "rgba(99,102,241,0.1)",
                        border: "1px solid rgba(99,102,241,0.2)",
                      }}
                    >
                      {/* Avatar */}
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-display font-700 text-white"
                        style={{
                          background:
                            "linear-gradient(135deg, #4f46e5, #7c3aed)",
                        }}
                      >
                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                      </div>
                      <span className="hidden sm:block text-sm text-slate-300 font-body max-w-[100px] truncate">
                        {user?.name?.split(" ")[0] || "User"}
                      </span>
                      <ChevronDown
                        size={14}
                        className="text-slate-400 transition-transform duration-200"
                        style={{
                          transform: userMenuOpen
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                        }}
                      />
                    </button>

                    {/* Dropdown */}
                    <AnimatePresence>
                      {userMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2 w-48 glass-strong rounded-xl overflow-hidden"
                          style={{
                            boxShadow:
                              "0 20px 60px rgba(0,0,0,0.5), 0 0 20px rgba(99,102,241,0.1)",
                          }}
                        >
                          {/* User info */}
                          <div
                            className="px-4 py-3 border-b"
                            style={{
                              borderColor: "rgba(99,102,241,0.15)",
                            }}
                          >
                            <p className="text-sm font-display font-600 text-slate-200 truncate">
                              {user?.name}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {user?.email}
                            </p>
                          </div>

                          {/* Menu items */}
                          <div className="p-1">
                            <Link
                              to="/profile"
                              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-indigo-500/10 transition-all duration-150"
                            >
                              <User size={14} />
                              My Profile
                            </Link>
                            <Link
                              to="/dashboard"
                              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-indigo-500/10 transition-all duration-150"
                            >
                              <LayoutDashboard size={14} />
                              Dashboard
                            </Link>
                            <Link
                              to="/settings"
                              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-indigo-500/10 transition-all duration-150"
                            >
                              <BookOpen size={14} />
                              Settings
                            </Link>
                            <div
                              className="my-1 border-t"
                              style={{ borderColor: "rgba(99,102,241,0.15)" }}
                            />
                            <button
                              onClick={handleLogout}
                              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all duration-150"
                            >
                              <LogOut size={14} />
                              Logout
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="btn-ghost text-sm hidden sm:flex"
                  >
                    Login
                  </Link>
                  <Link to="/register" className="btn-primary text-sm py-2 px-4">
                    <Sparkles size={14} />
                    Get Started
                  </Link>
                </>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white transition-colors"
                style={{ background: "rgba(99,102,241,0.1)" }}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden"
              style={{
                background: "rgba(2,6,23,0.98)",
                borderTop: "1px solid rgba(99,102,241,0.15)",
              }}
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {navLinks.map(({ label, path, icon: Icon }) => (
                  <Link
                    key={path}
                    to={path}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body transition-all duration-200"
                    style={{
                      color: isActive(path) ? "#a5b4fc" : "#94a3b8",
                      background: isActive(path)
                        ? "rgba(99,102,241,0.12)"
                        : "transparent",
                    }}
                  >
                    <Icon size={16} />
                    {label}
                  </Link>
                ))}

                {/* Mobile auth buttons */}
                <div className="mt-3 pt-3 flex flex-col gap-2" style={{ borderTop: "1px solid rgba(99,102,241,0.15)" }}>
                  {isLoggedIn ? (
                    <>
                      <Link to="/quiz" className="btn-primary justify-center text-sm">
                        <Brain size={15} />
                        Take Quiz
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="btn-secondary justify-center text-sm text-rose-400 border-rose-500/30"
                      >
                        <LogOut size={15} />
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="btn-secondary justify-center text-sm">
                        Login
                      </Link>
                      <Link to="/register" className="btn-primary justify-center text-sm">
                        <Sparkles size={14} />
                        Get Started Free
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Backdrop for user menu */}
      {userMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setUserMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;