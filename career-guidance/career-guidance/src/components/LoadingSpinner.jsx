const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-dark-900 z-50">
      {/* Background orbs */}
      <div
        className="orb orb-indigo"
        style={{
          width: "400px",
          height: "400px",
          top: "20%",
          left: "30%",
          transform: "translate(-50%, -50%)",
          opacity: 0.4,
        }}
      />
      <div
        className="orb orb-purple"
        style={{
          width: "300px",
          height: "300px",
          bottom: "20%",
          right: "30%",
          opacity: 0.3,
        }}
      />

      <div className="relative flex flex-col items-center gap-8">
        {/* Outer spinning ring */}
        <div className="relative w-24 h-24">
          {/* Ring 1 */}
          <div
            className="absolute inset-0 rounded-full border-2 border-transparent"
            style={{
              borderTopColor: "#6366f1",
              borderRightColor: "#6366f1",
              animation: "spin 1s linear infinite",
            }}
          />
          {/* Ring 2 */}
          <div
            className="absolute inset-2 rounded-full border-2 border-transparent"
            style={{
              borderBottomColor: "#a855f7",
              borderLeftColor: "#a855f7",
              animation: "spin 1.5s linear infinite reverse",
            }}
          />
          {/* Ring 3 */}
          <div
            className="absolute inset-4 rounded-full border-2 border-transparent"
            style={{
              borderTopColor: "#60a5fa",
              animation: "spin 2s linear infinite",
            }}
          />

          {/* Center dot */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-4 h-4 rounded-full"
              style={{
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                boxShadow: "0 0 20px rgba(99,102,241,0.8)",
                animation: "pulse 1.5s ease-in-out infinite",
              }}
            />
          </div>
        </div>

        {/* Logo text */}
        <div className="flex flex-col items-center gap-2">
          <span
            className="font-display font-800 text-2xl gradient-text"
            style={{ letterSpacing: "-0.02em" }}
          >
            CareerPath AI
          </span>
          <span className="text-slate-500 text-sm font-body">
            Loading your future...
          </span>
        </div>

        {/* Animated dots */}
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-indigo-500"
              style={{
                animation: `pulse 1.2s ease-in-out infinite`,
                animationDelay: `${i * 0.15}s`,
                opacity: 0.4,
              }}
            />
          ))}
        </div>
      </div>

      {/* Inline spin keyframe */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;