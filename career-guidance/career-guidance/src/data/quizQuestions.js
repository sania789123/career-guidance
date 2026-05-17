export const quizQuestions = [
  {
    id: 1,
    question: "Which subject do you enjoy the most in school?",
    emoji: "📚",
    options: [
      { text: "Mathematics & Physics", value: "MPC", score: { MPC: 3, BiPC: 0, MEC: 1, HEC: 0 } },
      { text: "Biology & Chemistry", value: "BiPC", score: { MPC: 0, BiPC: 3, MEC: 0, HEC: 0 } },
      { text: "Economics & Accounts", value: "MEC", score: { MPC: 0, BiPC: 0, MEC: 3, HEC: 1 } },
      { text: "History & Social Studies", value: "HEC", score: { MPC: 0, BiPC: 0, MEC: 1, HEC: 3 } },
    ],
  },
  {
    id: 2,
    question: "What kind of problems do you love solving?",
    emoji: "🧩",
    options: [
      { text: "Logical and numerical problems", value: "MPC", score: { MPC: 3, BiPC: 1, MEC: 2, HEC: 0 } },
      { text: "Understanding how living things work", value: "BiPC", score: { MPC: 0, BiPC: 3, MEC: 0, HEC: 0 } },
      { text: "Business and money-related problems", value: "MEC", score: { MPC: 0, BiPC: 0, MEC: 3, HEC: 1 } },
      { text: "Social and political problems", value: "HEC", score: { MPC: 0, BiPC: 0, MEC: 1, HEC: 3 } },
    ],
  },
  {
    id: 3,
    question: "Which activity sounds most exciting to you?",
    emoji: "🎯",
    options: [
      { text: "Building an app or website", value: "MPC", score: { MPC: 3, BiPC: 0, MEC: 1, HEC: 0 } },
      { text: "Helping sick people recover", value: "BiPC", score: { MPC: 0, BiPC: 3, MEC: 0, HEC: 0 } },
      { text: "Managing a company's finances", value: "MEC", score: { MPC: 0, BiPC: 0, MEC: 3, HEC: 0 } },
      { text: "Becoming an IAS officer", value: "HEC", score: { MPC: 0, BiPC: 0, MEC: 0, HEC: 3 } },
    ],
  },
  {
    id: 4,
    question: "How do you feel about Mathematics?",
    emoji: "➗",
    options: [
      { text: "I love it — it's my strongest subject", value: "love", score: { MPC: 3, BiPC: 0, MEC: 2, HEC: 0 } },
      { text: "I'm okay with it — manageable", value: "okay", score: { MPC: 1, BiPC: 1, MEC: 1, HEC: 0 } },
      { text: "I prefer Biology over Maths", value: "biology", score: { MPC: 0, BiPC: 3, MEC: 0, HEC: 0 } },
      { text: "I avoid it — more into arts/social", value: "avoid", score: { MPC: 0, BiPC: 0, MEC: 1, HEC: 3 } },
    ],
  },
  {
    id: 5,
    question: "What is your dream work environment?",
    emoji: "🏢",
    options: [
      { text: "Tech office with computers and code", value: "tech", score: { MPC: 3, BiPC: 0, MEC: 1, HEC: 0 } },
      { text: "Hospital or laboratory setting", value: "hospital", score: { MPC: 0, BiPC: 3, MEC: 0, HEC: 0 } },
      { text: "Corporate office or bank", value: "corporate", score: { MPC: 0, BiPC: 0, MEC: 3, HEC: 1 } },
      { text: "Government office or outdoors fieldwork", value: "govt", score: { MPC: 0, BiPC: 0, MEC: 0, HEC: 3 } },
    ],
  },
  {
    id: 6,
    question: "Which of these goals motivates you most?",
    emoji: "🌟",
    options: [
      { text: "Build technology that changes the world", value: "tech", score: { MPC: 3, BiPC: 0, MEC: 0, HEC: 0 } },
      { text: "Save lives and improve public health", value: "health", score: { MPC: 0, BiPC: 3, MEC: 0, HEC: 0 } },
      { text: "Build wealth and financial freedom", value: "finance", score: { MPC: 0, BiPC: 0, MEC: 3, HEC: 0 } },
      { text: "Serve the nation through governance", value: "nation", score: { MPC: 0, BiPC: 0, MEC: 0, HEC: 3 } },
    ],
  },
  {
    id: 7,
    question: "How do you prefer to spend your free time?",
    emoji: "⏰",
    options: [
      { text: "Coding, gaming, or exploring tech", value: "tech", score: { MPC: 3, BiPC: 0, MEC: 1, HEC: 0 } },
      { text: "Reading about science and nature", value: "science", score: { MPC: 1, BiPC: 3, MEC: 0, HEC: 0 } },
      { text: "Reading business news or investing", value: "business", score: { MPC: 0, BiPC: 0, MEC: 3, HEC: 1 } },
      { text: "Reading history, politics, current affairs", value: "current", score: { MPC: 0, BiPC: 0, MEC: 1, HEC: 3 } },
    ],
  },
  {
    id: 8,
    question: "What matters most to you in a career?",
    emoji: "💼",
    options: [
      { text: "High salary and global opportunities", value: "salary", score: { MPC: 3, BiPC: 1, MEC: 2, HEC: 0 } },
      { text: "Making a difference to people's lives", value: "impact", score: { MPC: 0, BiPC: 3, MEC: 0, HEC: 2 } },
      { text: "Financial independence and stability", value: "stability", score: { MPC: 1, BiPC: 0, MEC: 3, HEC: 1 } },
      { text: "Power, respect and serving the nation", value: "power", score: { MPC: 0, BiPC: 0, MEC: 0, HEC: 3 } },
    ],
  },
  {
    id: 9,
    question: "Which school project would you enjoy most?",
    emoji: "🔬",
    options: [
      { text: "Building a robot or coding a game", value: "MPC", score: { MPC: 3, BiPC: 0, MEC: 0, HEC: 0 } },
      { text: "A science project on plants or human body", value: "BiPC", score: { MPC: 0, BiPC: 3, MEC: 0, HEC: 0 } },
      { text: "A business plan or stock market analysis", value: "MEC", score: { MPC: 0, BiPC: 0, MEC: 3, HEC: 0 } },
      { text: "A documentary on a historical event", value: "HEC", score: { MPC: 0, BiPC: 0, MEC: 0, HEC: 3 } },
    ],
  },
  {
    id: 10,
    question: "Which entrance exam would you prefer preparing for?",
    emoji: "📝",
    options: [
      { text: "JEE / EAMCET (Engineering)", value: "MPC", score: { MPC: 3, BiPC: 0, MEC: 0, HEC: 0 } },
      { text: "NEET (Medical)", value: "BiPC", score: { MPC: 0, BiPC: 3, MEC: 0, HEC: 0 } },
      { text: "CA Foundation / CLAT / BBA", value: "MEC", score: { MPC: 0, BiPC: 0, MEC: 3, HEC: 1 } },
      { text: "UPSC / State PSC (Civil Services)", value: "HEC", score: { MPC: 0, BiPC: 0, MEC: 0, HEC: 3 } },
    ],
  },
];

export const streamDetails = {
  MPC: {
    name: "MPC",
    fullName: "Maths, Physics & Chemistry",
    emoji: "⚛️",
    tagline: "The path of logic, innovation & technology",
    color: "from-blue-500 to-indigo-600",
    bgColor: "rgba(99,102,241,0.1)",
    borderColor: "rgba(99,102,241,0.3)",
    description:
      "You have a strong analytical and logical mindset. MPC stream opens doors to Engineering, Technology, AI, Data Science, and Research — the fastest growing fields in India and globally.",
    topCareers: ["Software Engineer", "Data Scientist", "AI Engineer", "Cybersecurity Expert", "Civil Engineer"],
    topColleges: ["IITs", "NITs", "BITS Pilani", "IIIT Hyderabad", "VIT"],
    exam: "JEE Main / JEE Advanced / EAMCET",
    avgSalary: "₹6 LPA – ₹50 LPA",
    jobMarket: "Booming",
    subjects: ["Mathematics", "Physics", "Chemistry"],
    optional: ["Computer Science", "Electronics"],
  },
  BiPC: {
    name: "BiPC",
    fullName: "Biology, Physics & Chemistry",
    emoji: "🧬",
    tagline: "The path of life, healing & discovery",
    color: "from-green-500 to-teal-600",
    bgColor: "rgba(16,185,129,0.1)",
    borderColor: "rgba(16,185,129,0.3)",
    description:
      "You are caring, curious about life sciences, and want to make a real difference. BiPC leads to Medicine, Pharmacy, Biotechnology, and Healthcare — noble and high-demand fields.",
    topCareers: ["Doctor (MBBS)", "Pharmacist", "Dentist", "Biotechnologist", "Physiotherapist"],
    topColleges: ["AIIMS", "JIPMER", "CMC Vellore", "Osmania Medical", "NIMHANS"],
    exam: "NEET UG / AIIMS",
    avgSalary: "₹5 LPA – ₹30 LPA",
    jobMarket: "Very Stable",
    subjects: ["Biology", "Physics", "Chemistry"],
    optional: ["Botany", "Zoology", "Microbiology"],
  },
  MEC: {
    name: "MEC",
    fullName: "Maths, Economics & Commerce",
    emoji: "📊",
    tagline: "The path of business, finance & enterprise",
    color: "from-yellow-500 to-orange-500",
    bgColor: "rgba(245,158,11,0.1)",
    borderColor: "rgba(245,158,11,0.3)",
    description:
      "You have a business mindset and love understanding money and markets. MEC leads to CA, Banking, Finance, Economics, and Business Management — the backbone of India's economy.",
    topCareers: ["Chartered Accountant", "Investment Banker", "Economist", "Business Analyst", "Company Secretary"],
    topColleges: ["SRCC Delhi", "Loyola College", "Christ University", "Narsee Monjee", "ICAI"],
    exam: "CA Foundation / BBA / CLAT / CUET",
    avgSalary: "₹5 LPA – ₹25 LPA",
    jobMarket: "Stable & Growing",
    subjects: ["Mathematics", "Economics", "Commerce"],
    optional: ["Accountancy", "Business Studies"],
  },
  HEC: {
    name: "HEC",
    fullName: "History, Economics & Civics",
    emoji: "🏛️",
    tagline: "The path of governance, law & social change",
    color: "from-purple-500 to-pink-500",
    bgColor: "rgba(168,85,247,0.1)",
    borderColor: "rgba(168,85,247,0.3)",
    description:
      "You are passionate about society, governance, and making the world a better place. HEC leads to Civil Services, Law, Journalism, and Social Work — fields with deep impact and prestige.",
    topCareers: ["IAS / IPS Officer", "Lawyer", "Journalist", "Diplomat", "Social Entrepreneur"],
    topColleges: ["Delhi University", "JNU", "Hyderabad University", "Symbiosis Law", "NLUs"],
    exam: "UPSC CSE / CLAT / CUET",
    avgSalary: "₹4 LPA – ₹18 LPA + perks",
    jobMarket: "Competitive but Prestigious",
    subjects: ["History", "Economics", "Civics"],
    optional: ["Political Science", "Sociology", "Geography"],
  },
};

// ── Quiz scoring logic ──────────────────────────────────────────
export const calculateResult = (answers) => {
  const scores = { MPC: 0, BiPC: 0, MEC: 0, HEC: 0 };

  answers.forEach((answer) => {
    if (answer && answer.score) {
      Object.keys(answer.score).forEach((stream) => {
        scores[stream] += answer.score[stream];
      });
    }
  });

  // Find the stream with highest score
  const recommended = Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b
  );

  // Calculate percentages
  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const percentages = {};
  Object.keys(scores).forEach((stream) => {
    percentages[stream] = total > 0 ? Math.round((scores[stream] / total) * 100) : 25;
  });

  return {
    recommended,
    scores,
    percentages,
    detail: streamDetails[recommended],
  };
};