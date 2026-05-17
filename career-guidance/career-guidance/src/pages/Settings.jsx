import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Settings as SettingsIcon,
  Bell,
  Shield,
  Palette,
  Globe,
  ChevronRight,
  Check,
  Sparkles,
  Brain,
  Trash2,
  Download,
  Moon,
  Sun,
  Volume2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Save,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const ToggleSwitch = ({ enabled, onChange }) => (
  <button
    onClick={() => onChange(!enabled)}
    className="relative w-11 h-6 rounded-full transition-all duration-300 flex-shrink-0"
    style={{
      background: enabled
        ? "linear-gradient(135deg, #4f46e5, #7c3aed)"
        : "rgba(99,102,241,0.15)",
      border: enabled
        ? "none"
        : "1px solid rgba(99,102,241,0.2)",
      boxShadow: enabled ? "0 0 12px rgba(99,102,241,0.4)" : "none",
    }}
  >
    <div
      className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all duration-300"
      style={{
        left: enabled ? "calc(100% - 22px)" : "2px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
      }}
    />
  </button>
);

const SettingRow = ({ icon: Icon, title, desc, children, color = "#6366f1" }) => (
  <div
    className="flex items-center justify-between gap-4 py-4"
    style={{ borderBottom: "1px solid rgba(99,102,241,0.08)" }}
  >
    <div className="flex items-center gap-3 flex-1 min-w-0">
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}15`, border: `1px solid ${color}20` }}
      >
        <Icon size={16} style={{ color }} />
      </div>
      <div className="min-w-0">
        <p className="font-display font-600 text-white text-sm">{title}</p>
        {desc && (
          <p className="text-slate-500 text-xs font-body mt-0.5">{desc}</p>
        )}
      </div>
    </div>
    <div className="flex-shrink-0">{children}</div>
  </div>
);

const Settings = () => {
  const { user, isLoggedIn, logout } = useAuth();

  const [notifications, setNotifications] = useState({
    quizReminders: true,
    careerUpdates: true,
    scholarshipAlerts: true,
    emailDigest: false,
  });

  const [preferences, setPreferences] = useState({
    darkMode: true,
    soundEffects: false,
    animations: true,
    compactMode: false,
  });

  const [language, setLanguage] = useState("english");
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [activeSection, setActiveSection] = useState("appearance");

  const sections = [
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "privacy", label: "Privacy", icon: Shield },
    { id: "account", label: "Account", icon: SettingsIcon },
    { id: "language", label: "Language", icon: Globe },
  ];

  const languages = [
    { id: "english", label: "English", native: "English" },
    { id: "hindi", label: "Hindi", native: "हिंदी" },
    { id: "telugu", label: "Telugu", native: "తెలుగు" },
    { id: "tamil", label: "Tamil", native: "தமிழ்" },
    { id: "kannada", label: "Kannada", native: "ಕನ್ನಡ" },
    { id: "marathi", label: "Marathi", native: "मराठी" },
  ];

  const handleClearData = () => {
    toast(
      "This will clear your quiz results and saved careers. Feature coming soon!",
      { icon: "⚠️" }
    );
  };

  const handleExportData = () => {
    const data = {
      user: {
        name: user?.name,
        email: user?.email,
        savedCareers: user?.savedCareers,
        progress: user?.progress,
      },
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "careerpath-data.json";
    a.click();
    toast.success("Data exported successfully!");
  };

  if (!isLoggedIn) {
    return (
      <div className="page-wrapper flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong p-10 rounded-2xl text-center max-w-md"
        >
          <div className="text-5xl mb-4">⚙️</div>
          <h2 className="font-display font-800 text-2xl text-white mb-3">
            Login to Access Settings
          </h2>
          <p className="text-slate-400 text-sm mb-6 font-body">
            Create a free account to personalise your CareerPath AI experience.
          </p>
          <div className="flex flex-col gap-3">
            <Link to="/register" className="btn-primary justify-center py-3">
              <Sparkles size={16} />
              Create Free Account
            </Link>
            <Link to="/login" className="btn-secondary justify-center py-3">
              Login
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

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
          opacity: 0.1,
        }}
      />

      <div className="max-w-5xl mx-auto relative">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-1">
            <SettingsIcon size={16} className="text-indigo-400" />
            <span className="text-slate-500 text-sm">Settings</span>
          </div>
          <h1
            className="font-display font-800 text-3xl text-white"
            style={{ letterSpacing: "-0.02em" }}
          >
            Settings &{" "}
            <span className="gradient-text">Preferences</span>
          </h1>
          <p className="text-slate-400 text-sm font-body mt-1">
            Personalise your CareerPath AI experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* ── Sidebar ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass p-3 rounded-2xl h-fit"
          >
            {sections.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveSection(id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-display font-600 transition-all duration-200 mb-1"
                style={{
                  background:
                    activeSection === id
                      ? "linear-gradient(135deg, rgba(79,70,229,0.2), rgba(124,58,237,0.15))"
                      : "transparent",
                  color:
                    activeSection === id ? "#a5b4fc" : "#64748b",
                  border:
                    activeSection === id
                      ? "1px solid rgba(99,102,241,0.25)"
                      : "1px solid transparent",
                }}
              >
                <Icon size={15} />
                {label}
                {activeSection === id && (
                  <ChevronRight size={13} className="ml-auto" />
                )}
              </button>
            ))}
          </motion.div>

          {/* ── Content ── */}
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-3 glass p-6 rounded-2xl"
          >
            {/* ── APPEARANCE ── */}
            {activeSection === "appearance" && (
              <div>
                <h2 className="font-display font-700 text-white text-base mb-5 flex items-center gap-2">
                  <Palette size={16} className="text-indigo-400" />
                  Appearance
                </h2>

                <SettingRow
                  icon={Moon}
                  title="Dark Mode"
                  desc="Use dark theme (recommended for eyes)"
                  color="#6366f1"
                >
                  <ToggleSwitch
                    enabled={preferences.darkMode}
                    onChange={(v) =>
                      setPreferences({ ...preferences, darkMode: v })
                    }
                  />
                </SettingRow>

                <SettingRow
                  icon={Sun}
                  title="Smooth Animations"
                  desc="Enable page and card animations"
                  color="#f59e0b"
                >
                  <ToggleSwitch
                    enabled={preferences.animations}
                    onChange={(v) => {
                      setPreferences({ ...preferences, animations: v });
                      toast.success(
                        v ? "Animations enabled" : "Animations disabled"
                      );
                    }}
                  />
                </SettingRow>

                <SettingRow
                  icon={SettingsIcon}
                  title="Compact Mode"
                  desc="Show more content with less spacing"
                  color="#a855f7"
                >
                  <ToggleSwitch
                    enabled={preferences.compactMode}
                    onChange={(v) =>
                      setPreferences({ ...preferences, compactMode: v })
                    }
                  />
                </SettingRow>

                <SettingRow
                  icon={Volume2}
                  title="Sound Effects"
                  desc="Play sounds on quiz completion"
                  color="#06b6d4"
                >
                  <ToggleSwitch
                    enabled={preferences.soundEffects}
                    onChange={(v) =>
                      setPreferences({ ...preferences, soundEffects: v })
                    }
                  />
                </SettingRow>

                {/* Theme preview */}
                <div className="mt-6">
                  <p className="text-xs text-slate-500 font-display font-600 uppercase tracking-wider mb-3">
                    Color Theme
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {[
                      { name: "Indigo", color: "#6366f1", active: true },
                      { name: "Purple", color: "#a855f7", active: false },
                      { name: "Cyan", color: "#06b6d4", active: false },
                      { name: "Green", color: "#10b981", active: false },
                      { name: "Pink", color: "#ec4899", active: false },
                      { name: "Orange", color: "#f59e0b", active: false },
                    ].map((theme) => (
                      <button
                        key={theme.name}
                        onClick={() =>
                          toast(`${theme.name} theme coming soon!`, {
                            icon: "🎨",
                          })
                        }
                        className="flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all duration-200 hover:scale-105"
                        style={{
                          background: theme.active
                            ? `${theme.color}15`
                            : "rgba(15,23,42,0.5)",
                          border: theme.active
                            ? `1px solid ${theme.color}40`
                            : "1px solid rgba(99,102,241,0.1)",
                        }}
                      >
                        <div
                          className="w-6 h-6 rounded-full relative"
                          style={{ background: theme.color }}
                        >
                          {theme.active && (
                            <Check
                              size={12}
                              className="text-white absolute inset-0 m-auto"
                            />
                          )}
                        </div>
                        <span className="text-xs text-slate-500">
                          {theme.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => toast.success("Appearance settings saved!")}
                  className="btn-primary mt-6 py-2.5 px-6"
                >
                  <Save size={14} />
                  Save Changes
                </button>
              </div>
            )}

            {/* ── NOTIFICATIONS ── */}
            {activeSection === "notifications" && (
              <div>
                <h2 className="font-display font-700 text-white text-base mb-5 flex items-center gap-2">
                  <Bell size={16} className="text-indigo-400" />
                  Notification Preferences
                </h2>

                <SettingRow
                  icon={Brain}
                  title="Quiz Reminders"
                  desc="Remind me to complete my career quiz"
                  color="#6366f1"
                >
                  <ToggleSwitch
                    enabled={notifications.quizReminders}
                    onChange={(v) =>
                      setNotifications({ ...notifications, quizReminders: v })
                    }
                  />
                </SettingRow>

                <SettingRow
                  icon={Sparkles}
                  title="Career Updates"
                  desc="Get notified about new career paths added"
                  color="#a855f7"
                >
                  <ToggleSwitch
                    enabled={notifications.careerUpdates}
                    onChange={(v) =>
                      setNotifications({
                        ...notifications,
                        careerUpdates: v,
                      })
                    }
                  />
                </SettingRow>

                <SettingRow
                  icon={Bell}
                  title="Scholarship Alerts"
                  desc="Alert me when scholarship deadlines are near"
                  color="#f59e0b"
                >
                  <ToggleSwitch
                    enabled={notifications.scholarshipAlerts}
                    onChange={(v) =>
                      setNotifications({
                        ...notifications,
                        scholarshipAlerts: v,
                      })
                    }
                  />
                </SettingRow>

                <SettingRow
                  icon={Mail}
                  title="Weekly Email Digest"
                  desc="Receive a weekly career tips newsletter"
                  color="#10b981"
                >
                  <ToggleSwitch
                    enabled={notifications.emailDigest}
                    onChange={(v) =>
                      setNotifications({ ...notifications, emailDigest: v })
                    }
                  />
                </SettingRow>

                <div
                  className="mt-6 p-4 rounded-xl text-sm text-slate-400 font-body"
                  style={{
                    background: "rgba(99,102,241,0.06)",
                    border: "1px solid rgba(99,102,241,0.12)",
                  }}
                >
                  💡 Notifications are currently simulated. Real push
                  notifications will be enabled in a future update.
                </div>

                <button
                  onClick={() =>
                    toast.success("Notification preferences saved!")
                  }
                  className="btn-primary mt-4 py-2.5 px-6"
                >
                  <Save size={14} />
                  Save Preferences
                </button>
              </div>
            )}

            {/* ── PRIVACY ── */}
            {activeSection === "privacy" && (
              <div>
                <h2 className="font-display font-700 text-white text-base mb-5 flex items-center gap-2">
                  <Shield size={16} className="text-indigo-400" />
                  Privacy & Data
                </h2>

                <div className="flex flex-col gap-4">
                  {/* Data usage info */}
                  <div
                    className="p-5 rounded-xl"
                    style={{
                      background: "rgba(99,102,241,0.06)",
                      border: "1px solid rgba(99,102,241,0.12)",
                    }}
                  >
                    <h3 className="font-display font-600 text-white text-sm mb-2 flex items-center gap-2">
                      <Shield size={14} className="text-indigo-400" />
                      How We Use Your Data
                    </h3>
                    <div className="flex flex-col gap-2 text-xs text-slate-400 font-body">
                      {[
                        "Your quiz answers are used only to generate your stream recommendation",
                        "We never sell your personal data to third parties",
                        "Your saved careers are stored locally on your device",
                        "Email is used only for account authentication",
                        "We use anonymous analytics to improve the platform",
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2"
                        >
                          <Check
                            size={11}
                            className="text-emerald-400 flex-shrink-0 mt-0.5"
                          />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Export data */}
                  <div
                    className="p-5 rounded-xl"
                    style={{
                      background: "rgba(15,23,42,0.5)",
                      border: "1px solid rgba(99,102,241,0.12)",
                    }}
                  >
                    <h3 className="font-display font-600 text-white text-sm mb-1">
                      Export Your Data
                    </h3>
                    <p className="text-slate-500 text-xs font-body mb-3">
                      Download all your data including quiz results and saved
                      careers
                    </p>
                    <button
                      onClick={handleExportData}
                      className="btn-secondary text-xs py-2 px-4"
                    >
                      <Download size={13} />
                      Export as JSON
                    </button>
                  </div>

                  {/* Clear data */}
                  <div
                    className="p-5 rounded-xl"
                    style={{
                      background: "rgba(244,63,94,0.05)",
                      border: "1px solid rgba(244,63,94,0.15)",
                    }}
                  >
                    <h3 className="font-display font-600 text-white text-sm mb-1">
                      Clear All Data
                    </h3>
                    <p className="text-slate-500 text-xs font-body mb-3">
                      This will permanently delete your quiz results and saved
                      careers. This action cannot be undone.
                    </p>
                    <button
                      onClick={handleClearData}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-display font-600 text-rose-400 transition-all duration-200 hover:bg-rose-500/10"
                      style={{
                        border: "1px solid rgba(244,63,94,0.25)",
                      }}
                    >
                      <Trash2 size={14} />
                      Clear Data
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── ACCOUNT ── */}
            {activeSection === "account" && (
              <div>
                <h2 className="font-display font-700 text-white text-base mb-5 flex items-center gap-2">
                  <SettingsIcon size={16} className="text-indigo-400" />
                  Account Settings
                </h2>

                {/* Current account info */}
                <div
                  className="p-5 rounded-xl mb-5"
                  style={{
                    background: "rgba(15,23,42,0.5)",
                    border: "1px solid rgba(99,102,241,0.12)",
                  }}
                >
                  <p className="text-xs text-slate-500 mb-3 font-display font-600 uppercase tracking-wider">
                    Current Account
                  </p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-800 text-xl text-white"
                      style={{
                        background:
                          "linear-gradient(135deg, #4f46e5, #7c3aed)",
                      }}
                    >
                      {user?.name?.charAt(0)?.toUpperCase()}
                    </div>
                    <div>
                      <p className="font-display font-700 text-white text-sm">
                        {user?.name}
                      </p>
                      <p className="text-slate-500 text-xs font-body">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Change password */}
                <div
                  className="p-5 rounded-xl mb-5"
                  style={{
                    background: "rgba(15,23,42,0.5)",
                    border: "1px solid rgba(99,102,241,0.12)",
                  }}
                >
                  <h3 className="font-display font-600 text-white text-sm mb-3 flex items-center gap-2">
                    <Lock size={13} className="text-indigo-400" />
                    Change Password
                  </h3>
                  <div className="relative mb-3">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="New password (min. 6 characters)"
                      className="input-field pr-10 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                    >
                      {showPassword ? (
                        <EyeOff size={15} />
                      ) : (
                        <Eye size={15} />
                      )}
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      if (newPassword.length < 6) {
                        toast.error("Password must be at least 6 characters");
                        return;
                      }
                      toast.success(
                        "Password update coming with backend integration!"
                      );
                      setNewPassword("");
                    }}
                    className="btn-primary text-xs py-2 px-4"
                  >
                    <Save size={13} />
                    Update Password
                  </button>
                </div>

                {/* Email */}
                <div
                  className="p-5 rounded-xl mb-5"
                  style={{
                    background: "rgba(15,23,42,0.5)",
                    border: "1px solid rgba(99,102,241,0.12)",
                  }}
                >
                  <h3 className="font-display font-600 text-white text-sm mb-3 flex items-center gap-2">
                    <Mail size={13} className="text-indigo-400" />
                    Email Address
                  </h3>
                  <input
                    type="email"
                    defaultValue={user?.email}
                    className="input-field text-sm mb-3"
                    disabled
                    style={{ opacity: 0.6 }}
                  />
                  <p className="text-slate-600 text-xs font-body">
                    Email changes require backend integration
                  </p>
                </div>

                {/* Danger zone */}
                <div
                  className="p-5 rounded-xl"
                  style={{
                    background: "rgba(244,63,94,0.05)",
                    border: "1px solid rgba(244,63,94,0.15)",
                  }}
                >
                  <h3 className="font-display font-600 text-rose-400 text-sm mb-1">
                    Danger Zone
                  </h3>
                  <p className="text-slate-500 text-xs font-body mb-3">
                    Logging out will clear your session. You can log back in
                    anytime.
                  </p>
                  <button
                    onClick={() => {
                      logout();
                      toast.success("Logged out successfully!");
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-display font-600 text-rose-400 transition-all duration-200 hover:bg-rose-500/10"
                    style={{
                      border: "1px solid rgba(244,63,94,0.25)",
                    }}
                  >
                    <Trash2 size={14} />
                    Logout & Clear Session
                  </button>
                </div>
              </div>
            )}

            {/* ── LANGUAGE ── */}
            {activeSection === "language" && (
              <div>
                <h2 className="font-display font-700 text-white text-base mb-2 flex items-center gap-2">
                  <Globe size={16} className="text-indigo-400" />
                  Language & Region
                </h2>
                <p className="text-slate-500 text-sm font-body mb-6">
                  Multi-language support is coming soon! Currently available in
                  English.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                  {languages.map((lang) => (
                    <button
                      key={lang.id}
                      onClick={() => {
                        setLanguage(lang.id);
                        if (lang.id !== "english") {
                          toast(
                            `${lang.label} coming soon! 🌏`,
                            { icon: "🚧" }
                          );
                        } else {
                          toast.success("English selected!");
                        }
                      }}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-200 hover:scale-105"
                      style={{
                        background:
                          language === lang.id
                            ? "rgba(99,102,241,0.15)"
                            : "rgba(15,23,42,0.5)",
                        border:
                          language === lang.id
                            ? "1px solid rgba(99,102,241,0.4)"
                            : "1px solid rgba(99,102,241,0.1)",
                      }}
                    >
                      <span
                        className="font-display font-700 text-base"
                        style={{
                          color:
                            language === lang.id ? "#a5b4fc" : "#64748b",
                        }}
                      >
                        {lang.native}
                      </span>
                      <span className="text-xs text-slate-500">
                        {lang.label}
                      </span>
                      {language === lang.id && (
                        <div
                          className="flex items-center gap-1 text-xs"
                          style={{ color: "#a5b4fc" }}
                        >
                          <Check size={10} />
                          Active
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div
                  className="p-4 rounded-xl text-sm text-slate-400 font-body"
                  style={{
                    background: "rgba(99,102,241,0.06)",
                    border: "1px solid rgba(99,102,241,0.12)",
                  }}
                >
                  🌏 We are working on adding Telugu, Hindi, Tamil, Kannada
                  and Marathi support. Stay tuned for updates!
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Settings;