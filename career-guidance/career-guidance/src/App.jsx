import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoadingSpinner from "./components/LoadingSpinner";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Quiz from "./pages/Quiz";
import Dashboard from "./pages/Dashboard";
import CareerRecommendations from "./pages/CareerRecommendations";
import CareerDetails from "./pages/CareerDetails";
import Roadmap from "./pages/Roadmap";
import CompareCareer from "./pages/CompareCareer";
import Scholarships from "./pages/Scholarships";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

// Auth
import { useAuth } from "./context/AuthContext";

// Pages that should NOT show Navbar/Footer
const authPages = ["/login", "/register"];

// Scroll to top on every page change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  const location = useLocation();
  const { loading } = useAuth();
  const isAuthPage = authPages.includes(location.pathname);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-dark-900 text-slate-200 font-body">
      {/* Noise texture overlay for depth */}
      <div className="noise-overlay" />

      {/* Navbar — hidden on login/register */}
      {!isAuthPage && <Navbar />}

      {/* All Pages */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/scholarships" element={<Scholarships />} />

          {/* App Routes */}
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/careers" element={<CareerRecommendations />} />
          <Route path="/careers/:id" element={<CareerDetails />} />
          <Route path="/roadmap/:id" element={<Roadmap />} />
          <Route path="/compare" element={<CompareCareer />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>

      {/* Footer — hidden on login/register */}
      {!isAuthPage && <Footer />}
    </div>
  );
};

export default App;