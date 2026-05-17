import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  RotateCcw,
  ChevronDown,
} from "lucide-react";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";

const SYSTEM_PROMPT = `You are CareerPath AI — a friendly, expert career counsellor specifically for Indian students after 10th grade.

Your job:
- Help students choose between MPC, BiPC, MEC, HEC streams
- Explain career options clearly in simple language
- Give salary ranges, entrance exams, top colleges in India
- Motivate confused or stressed students
- Answer questions about JEE, NEET, UPSC, CA, and other entrance exams
- Give practical advice about skills, internships, and roadmaps

Rules:
- Always be encouraging and positive
- Keep answers concise (3-5 lines max unless asked for more)
- Use emojis occasionally to be friendly
- If asked something unrelated to careers/education, politely redirect
- Always mention that guidance is general and they should consult a school counsellor too
- Speak in simple English that a 15-16 year old can understand`;

const quickQuestions = [
  "Which stream should I choose after 10th?",
  "What is the salary of a Software Engineer?",
  "How do I prepare for JEE?",
  "Is NEET very difficult?",
  "What careers are good for MEC students?",
  "How to become an IAS officer?",
];

const TypingIndicator = () => (
  <div className="flex items-center gap-2 px-4 py-3 rounded-2xl rounded-bl-sm max-w-[80px]"
    style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.2)" }}>
    <span className="typing-dot" />
    <span className="typing-dot" />
    <span className="typing-dot" />
  </div>
);

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      text: "Hi! 👋 I'm CareerPath AI, your personal career counsellor.\n\nI can help you choose the right stream after 10th, explore career options, understand entrance exams, and plan your future.\n\nWhat would you like to know? 🚀",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showQuick, setShowQuick] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const callGemini = async (userMessage, history) => {
    // If no API key, use fallback responses
    if (!GEMINI_API_KEY) {
      return getFallbackResponse(userMessage);
    }

    try {
      const conversationHistory = history
        .slice(-6) // Last 6 messages for context
        .map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.text }],
        }));

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: [
              ...conversationHistory,
              { role: "user", parts: [{ text: userMessage }] },
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 512,
            },
          }),
        }
      );

      if (!response.ok) throw new Error("API error");
      const data = await response.json();
      return (
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "I couldn't process that. Please try again!"
      );
    } catch (error) {
      return getFallbackResponse(userMessage);
    }
  };

  // Fallback responses when no API key
  const getFallbackResponse = (message) => {
    const msg = message.toLowerCase();
    if (msg.includes("mpc") || msg.includes("engineering") || msg.includes("jee")) {
      return "MPC (Maths, Physics, Chemistry) is perfect if you love technology! 🔧\n\nWith MPC you can become a Software Engineer, Data Scientist, AI Engineer, or Civil Engineer. The JEE exam gets you into IITs and NITs — India's top engineering colleges.\n\nSalaries range from ₹4 LPA to ₹50+ LPA depending on your skills. Want to know more about any specific career?";
    }
    if (msg.includes("bipc") || msg.includes("neet") || msg.includes("doctor") || msg.includes("medical")) {
      return "BiPC (Biology, Physics, Chemistry) is the path to medicine! 🩺\n\nYou can become a Doctor (MBBS), Pharmacist, Dentist, or Biotechnologist. NEET is the entrance exam for medical colleges.\n\nAIIMS and JIPMER are the top medical colleges. MBBS takes 5.5 years but it's one of the most respected careers in India!";
    }
    if (msg.includes("mec") || msg.includes("commerce") || msg.includes("ca") || msg.includes("chartered")) {
      return "MEC (Maths, Economics, Commerce) leads to amazing finance careers! 📊\n\nCA (Chartered Accountant) is one of the highest-paying careers — ₹7-25 LPA. You can also become a Banker, Investment Analyst, or Business Manager.\n\nCA Foundation exam is your first step after 12th. It takes about 4.5 years to complete the CA journey.";
    }
    if (msg.includes("hec") || msg.includes("ias") || msg.includes("upsc") || msg.includes("civil")) {
      return "HEC (History, Economics, Civics) is the gateway to Civil Services! 🏛️\n\nIAS, IPS, and IFS officers are the most respected government servants in India. UPSC Civil Services exam is the path.\n\nIt requires 2-3 years of dedicated preparation after graduation. Any stream graduate can appear for UPSC!";
    }
    if (msg.includes("salary") || msg.includes("earn") || msg.includes("money")) {
      return "Here are some average salaries in India! 💰\n\n• Software Engineer: ₹4-40 LPA\n• Data Scientist: ₹6-50 LPA\n• Doctor: ₹6-30 LPA\n• CA: ₹7-25 LPA\n• IAS Officer: ₹7-18 LPA + perks\n• UI/UX Designer: ₹3-20 LPA\n\nSalary depends on your college, skills, and experience. Which career are you interested in?";
    }
    if (msg.includes("scholarship")) {
      return "Great question about scholarships! 🎓\n\nTop scholarships for 10th pass students:\n• NSP (National Scholarship Portal) — up to ₹25,000/year\n• KVPY — ₹5,000/month for science students\n• INSPIRE — ₹80,000/year for top 1% students\n• AICTE Pragati — ₹50,000/year for girls\n\nCheck our Scholarships page for full details and how to apply!";
    }
    if (msg.includes("stream") || msg.includes("choose") || msg.includes("which")) {
      return "Choosing a stream is a big decision! Here's a simple guide 🎯\n\n• Love coding & tech? → MPC\n• Want to be a doctor? → BiPC\n• Interested in business & money? → MEC\n• Dream of becoming IAS? → HEC\n\nThe best way is to take our quiz! It analyses your interests and gives you a personalised recommendation. Want to try it?";
    }
    return "That's a great question! 🤔\n\nI'm here to help you with career guidance after 10th grade. I can help with:\n• Choosing the right stream (MPC/BiPC/MEC/HEC)\n• Career exploration and salaries\n• Entrance exam guidance (JEE, NEET, UPSC, CA)\n• Scholarship information\n• Career roadmaps\n\nWhat would you like to know more about?";
  };

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || isLoading) return;

    setInput("");
    setShowQuick(false);

    const userMsg = {
      id: Date.now(),
      role: "user",
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    const response = await callGemini(userText, messages);

    const assistantMsg = {
      id: Date.now() + 1,
      role: "assistant",
      text: response,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, assistantMsg]);
    setIsLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: 1,
        role: "assistant",
        text: "Hi again! 👋 How can I help you with your career planning today?",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setShowQuick(true);
  };

  return (
    <>
      {/* ── Floating Button ── */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl flex items-center justify-center shadow-glow-md transition-all duration-300"
        style={{
          background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
          boxShadow: isOpen
            ? "0 0 0 rgba(99,102,241,0)"
            : "0 0 30px rgba(99,102,241,0.5)",
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open career chatbot"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} className="text-white" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle size={22} className="text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Pulse ring on button */}
      {!isOpen && (
        <div
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-2xl pointer-events-none"
          style={{
            animation: "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
            background: "rgba(99,102,241,0.3)",
          }}
        />
      )}

      {/* ── Chat Window ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-24 right-6 z-50 w-[350px] sm:w-[400px] flex flex-col rounded-2xl overflow-hidden"
            style={{
              height: "520px",
              background: "#0a0f1e",
              border: "1px solid rgba(99,102,241,0.25)",
              boxShadow: "0 25px 60px rgba(0,0,0,0.6), 0 0 40px rgba(99,102,241,0.1)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3 flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, rgba(79,70,229,0.3), rgba(124,58,237,0.2))",
                borderBottom: "1px solid rgba(99,102,241,0.2)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
                >
                  <Bot size={18} className="text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-display font-700 text-sm text-white">
                      CareerPath AI
                    </span>
                    <Sparkles size={12} className="text-indigo-400" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ animation: "pulse 2s infinite" }} />
                    <span className="text-xs text-slate-400">Online • Career Counsellor</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={resetChat}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                  title="Reset chat"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <ChevronDown size={15} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4"
              style={{ scrollbarWidth: "thin", scrollbarColor: "#4f46e5 transparent" }}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  {/* Avatar */}
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-1"
                    style={{
                      background:
                        msg.role === "assistant"
                          ? "linear-gradient(135deg, #4f46e5, #7c3aed)"
                          : "linear-gradient(135deg, #0f172a, #1e293b)",
                      border:
                        msg.role === "user"
                          ? "1px solid rgba(99,102,241,0.3)"
                          : "none",
                    }}
                  >
                    {msg.role === "assistant" ? (
                      <Bot size={14} className="text-white" />
                    ) : (
                      <User size={14} className="text-indigo-400" />
                    )}
                  </div>

                  {/* Bubble */}
                  <div className={`flex flex-col gap-1 max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                    <div
                      className="px-4 py-3 rounded-2xl text-sm font-body leading-relaxed whitespace-pre-wrap"
                      style={
                        msg.role === "assistant"
                          ? {
                              background: "rgba(99,102,241,0.12)",
                              border: "1px solid rgba(99,102,241,0.2)",
                              color: "#e2e8f0",
                              borderRadius: "4px 18px 18px 18px",
                            }
                          : {
                              background: "linear-gradient(135deg, #4f46e5, #6d28d9)",
                              color: "#ffffff",
                              borderRadius: "18px 4px 18px 18px",
                            }
                      }
                    >
                      {msg.text}
                    </div>
                    <span className="text-xs text-slate-600">{msg.time}</span>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2"
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
                  >
                    <Bot size={14} className="text-white" />
                  </div>
                  <TypingIndicator />
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick questions */}
            <AnimatePresence>
              {showQuick && messages.length <= 1 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-4 pb-2 flex flex-col gap-1 flex-shrink-0"
                >
                  <p className="text-xs text-slate-500 mb-1">Quick questions:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {quickQuestions.slice(0, 4).map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="text-xs px-3 py-1.5 rounded-full transition-all duration-200 hover:scale-105"
                        style={{
                          background: "rgba(99,102,241,0.1)",
                          border: "1px solid rgba(99,102,241,0.2)",
                          color: "#a5b4fc",
                        }}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div
              className="px-4 py-3 flex gap-2 flex-shrink-0"
              style={{ borderTop: "1px solid rgba(99,102,241,0.15)" }}
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about careers, streams, exams..."
                className="flex-1 text-sm outline-none bg-transparent"
                style={{
                  padding: "10px 14px",
                  background: "rgba(15,23,42,0.8)",
                  border: "1px solid rgba(99,102,241,0.2)",
                  borderRadius: "12px",
                  color: "#e2e8f0",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                disabled={isLoading}
              />
              <motion.button
                onClick={() => sendMessage()}
                disabled={!input.trim() || isLoading}
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200"
                style={{
                  background:
                    input.trim() && !isLoading
                      ? "linear-gradient(135deg, #4f46e5, #7c3aed)"
                      : "rgba(99,102,241,0.1)",
                  border: "1px solid rgba(99,102,241,0.2)",
                  cursor: input.trim() && !isLoading ? "pointer" : "not-allowed",
                }}
                whileTap={input.trim() && !isLoading ? { scale: 0.9 } : {}}
              >
                <Send
                  size={16}
                  style={{
                    color: input.trim() && !isLoading ? "#fff" : "#4f46e5",
                  }}
                />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes ping {
          75%, 100% { transform: scale(1.5); opacity: 0; }
        }
      `}</style>
    </>
  );
};

export default Chatbot;