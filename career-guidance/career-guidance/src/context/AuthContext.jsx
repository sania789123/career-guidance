import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quizResult, setQuizResult] = useState(null);

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem("cg_user");
    const savedQuiz = localStorage.getItem("cg_quiz");
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedQuiz) setQuizResult(JSON.parse(savedQuiz));
    setLoading(false);
  }, []);

  // Register
  const register = (name, email, password) => {
    const newUser = {
      uid: Date.now().toString(),
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
      savedCareers: [],
      progress: 10,
    };
    localStorage.setItem("cg_user", JSON.stringify(newUser));
    setUser(newUser);
    return { success: true };
  };

  // Login
  const login = (email, password) => {
    const savedUser = localStorage.getItem("cg_user");
    if (!savedUser) return { success: false, error: "No account found. Please register first." };
    const parsed = JSON.parse(savedUser);
    if (parsed.email !== email) return { success: false, error: "Email not found." };
    if (parsed.password !== password) return { success: false, error: "Wrong password." };
    setUser(parsed);
    return { success: true };
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("cg_user");
    localStorage.removeItem("cg_quiz");
    setQuizResult(null);
  };

  // Save quiz result
  const saveQuiz = (result) => {
    localStorage.setItem("cg_quiz", JSON.stringify(result));
    setQuizResult(result);
    // Update progress
    const updatedUser = { ...user, progress: 40 };
    localStorage.setItem("cg_user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  // Save career
  const saveCareer = (career) => {
    const updatedUser = {
      ...user,
      savedCareers: user.savedCareers?.find((c) => c.id === career.id)
        ? user.savedCareers.filter((c) => c.id !== career.id)
        : [...(user.savedCareers || []), career],
    };
    localStorage.setItem("cg_user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const value = {
    user,
    loading,
    quizResult,
    register,
    login,
    logout,
    saveQuiz,
    saveCareer,
    isLoggedIn: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};