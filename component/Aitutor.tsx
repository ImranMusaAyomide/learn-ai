import React, { useState } from "react";
import {
  FiSearch,
  FiBell,
  FiGrid,
  FiMap,
  FiClock,
  FiBookOpen,
  FiActivity,
  FiCheckSquare,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiCode,
  FiGlobe,
  FiBarChart2,
  FiPieChart,
  FiMoreHorizontal,
  FiBriefcase,
  FiArrowRight,
  FiAward,
  FiCpu,
} from "react-icons/fi";
import { FaFire } from "react-icons/fa";

const NAV_ITEMS = [
  { label: "Dashboard", icon: FiGrid },
  { label: "Learning RoadMap", icon: FiMap },
  { label: "My Courses", icon: FaFire },
  { label: "AI Tutor", icon: FiClock, active: true },
  { label: "Study Planner", icon: FiBookOpen },
  { label: "Analytics Dashboard", icon: FiActivity },
  { label: "Certificates", icon: FiCheckSquare },
];

const STARTERS = [
  {
    icon: FiCode,
    category: "Programming",
    title: "Review Python Functions",
    description:
      "Ask me to explain decorators, generators, or lambda expressions with practical examples.",
  },
  {
    icon: FiGlobe,
    category: "Language",
    title: "Business Spanish Practice",
    description:
      "Let's roleplay a client negotiation in Spanish. I'll correct your grammar in real-time.",
  },
  {
    icon: FiBarChart2,
    category: "Analytics",
    title: "Data Visualization Basics",
    description:
      "Help me choose the best chart type for my quarterly sales report and explain why.",
  },
  {
    icon: FiPieChart,
    category: "Economics",
    title: "Concept Deep Dive",
    description:
      "I'll break down the 'Law of Diminishing Returns' using a coffee shop analogy.",
  },
  {
    icon: FiMoreHorizontal,
    category: "Career",
    title: "Interview Prep",
    description:
      "Mock interview for a Senior Product Manager role. Focus on behavioral questions.",
  },
  {
    icon: FiBriefcase,
    category: "Economics",
    title: "Summarize Reading",
    description:
      "Paste your long PDF or article here, and I'll extract the top 5 key takeaways.",
  },
];

const SESSIONS = [
  {
    title: "Understanding Neural Networks",
    tag: "Advanced AI Ethics",
    time: "2 hours ago",
  },
  {
    title: "React State vs Props",
    tag: "Modern Web Stack",
    time: "Yesterday",
  },
  {
    title: "Project Management 101",
    tag: "Professional Skills",
    time: "Oct 12",
  },
  {
    title: "Project Management 101",
    tag: "Professional Skills",
    time: "Oct 12",
  },
];

function Sidebar({ onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <h2 className="text-3xl font-extrabold text-gray-900 px-1 mb-8 hidden lg:block">
        Workspace
      </h2>

      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={onNavigate}
              className={`w-full flex items-center gap-3 rounded-xl px-4 py-3.5 lg:py-3 text-sm font-medium transition-colors ${
                item.active
                  ? "bg-violet-600 text-white"
                  : "text-gray-700 hover:bg-gray-50 active:bg-gray-100"
              }`}
            >
              <Icon className="w-4.5 h-4.5 shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.active && (
                <span className="w-3.5 h-3.5 rounded-full border-2 border-white/80" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="pt-4 mt-4 border-t border-gray-100 space-y-1">
        <button
          type="button"
          className="w-full flex items-center gap-3 rounded-xl px-4 py-3.5 lg:py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 active:bg-gray-100 transition-colors"
        >
          <FiSettings className="w-4.5 h-4.5" />
          Account Settings
        </button>
        <button
          type="button"
          className="w-full flex items-center gap-3 rounded-xl px-4 py-3.5 lg:py-3 text-sm font-medium text-rose-500 hover:bg-rose-50 active:bg-rose-100 transition-colors"
        >
          <FiLogOut className="w-4.5 h-4.5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}

export default function AiTutor() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-white">
      {/* Top bar */}
      <header className="border-b border-gray-100 px-4 lg:px-8 py-4 flex items-center gap-3 lg:gap-6">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-2 -ml-2 text-gray-700"
          aria-label="Open menu"
        >
          <FiMenu className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-full bg-violet-600 flex items-center justify-center text-white">
            <FiCpu className="w-4.5 h-4.5" />
          </div>
          <span className="text-xl font-extrabold text-violet-600 hidden sm:inline">
            LearnAI
          </span>
        </div>

        <div className="flex-1 hidden md:flex items-center gap-2.5 border border-gray-200 rounded-full px-5 py-3 max-w-2xl">
          <FiSearch className="w-4.5 h-4.5 text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Search courses, skills, or AI prompts..."
            className="bg-transparent w-full text-sm placeholder-gray-400 focus:outline-none"
          />
        </div>

        <div className="ml-auto flex items-center gap-4 lg:gap-7 shrink-0">
          <button
            type="button"
            aria-label="Notifications"
            className="hidden sm:inline-flex text-gray-700"
          >
            <FiBell className="w-5 h-5" />
          </button>
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-700">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="whitespace-nowrap">7 Day Streak</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-violet-100 overflow-hidden shrink-0">
            <img
              src="/cat.svg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Mobile search row */}
      <div className="md:hidden px-4 pt-4">
        <div className="flex items-center gap-2.5 border border-gray-200 rounded-full px-4 py-2.5">
          <FiSearch className="w-4.5 h-4.5 text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Search courses, skills, or AI prompts..."
            className="bg-transparent w-full text-sm placeholder-gray-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-72 shrink-0 px-6 py-8 border-r border-gray-100 min-h-[calc(100vh-73px)]">
          <Sidebar />
        </aside>

        {/* Mobile sidebar drawer */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div
              className="absolute inset-0 bg-black/30"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="relative w-72 max-w-[85vw] bg-white h-full px-5 py-6 shadow-xl overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xl font-extrabold text-gray-900">
                  Workspace
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close menu"
                  className="p-2 -mr-2 text-gray-500"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>
              <Sidebar onNavigate={() => setSidebarOpen(false)} />
            </div>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 lg:py-10 space-y-8 lg:space-y-10 pb-16">
          {/* Hero */}
          <div className="relative bg-rose-50/60 rounded-2xl px-6 sm:px-10 py-8 sm:py-10 overflow-hidden">
            <FiCpu
              className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-violet-100 pointer-events-none"
              style={{ width: 320, height: 320 }}
            />
            <span className="hidden lg:block absolute right-16 top-1/2 -translate-y-1/2 text-8xl font-extrabold text-violet-100 select-none">
              Ai
            </span>

            <div className="relative max-w-xl">
              <span className="inline-block text-sm font-medium text-gray-700 bg-gray-200/70 rounded-full px-4 py-2 mb-5">
                AI Tutor Online
              </span>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
                Good morning, Sarah. What shall we master today?
              </h1>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                Your personal copilot is ready to explain complex concepts,
                help you practice skills, or quiz you on your current
                courses.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  className="bg-violet-600 hover:bg-violet-700 active:bg-violet-800 transition-colors text-white text-sm font-semibold rounded-xl px-6 py-3.5"
                >
                  Start New Session
                </button>
                <button
                  type="button"
                  className="bg-white hover:bg-gray-50 active:bg-gray-100 transition-colors text-gray-900 text-sm font-semibold rounded-xl px-6 py-3.5 border border-gray-200"
                >
                  AI Tutor Online
                </button>
              </div>
            </div>
          </div>

          {/* Content grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {/* Smart starters */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-5 sm:mb-6">
                <h2 className="text-xl sm:text-3xl font-extrabold text-gray-900">
                  Smart Starters
                </h2>
                <button
                  type="button"
                  className="text-sm sm:text-base text-gray-700 hover:text-violet-600 transition-colors font-medium whitespace-nowrap"
                >
                  View All Prompts
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
                {STARTERS.map((starter) => {
                  const Icon = starter.icon;
                  return (
                    <button
                      key={starter.title}
                      type="button"
                      className="text-left border border-gray-200 rounded-2xl p-5 hover:border-violet-200 active:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="w-11 h-11 rounded-full bg-rose-50 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-gray-700" />
                        </span>
                        <span className="text-xs sm:text-sm text-gray-500">
                          {starter.category}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5">
                        {starter.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        {starter.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Custom inquiry */}
              <div className="border border-gray-200 rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <FiSearch className="w-4.5 h-4.5 text-gray-400" />
                  <span className="text-sm sm:text-base font-medium text-gray-700">
                    Custom Inquiry
                  </span>
                </div>

                <div className="relative bg-rose-50/50 rounded-xl px-4 py-4 sm:py-5 mb-3">
                  <input
                    type="text"
                    placeholder="Ask me anything... (e.g. 'How do I optimize a SQL query?')"
                    className="bg-transparent w-full text-sm placeholder-gray-500 focus:outline-none pr-12"
                  />
                  <button
                    type="button"
                    aria-label="Send"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-violet-600 hover:bg-violet-700 active:bg-violet-800 transition-colors flex items-center justify-center shrink-0"
                  >
                    <FiArrowRight className="w-4 h-4 text-white" />
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-gray-400">
                  Tip: Try asking for a "summary", "quiz", or "code review".
                </p>
              </div>
            </div>

            {/* Recent sessions */}
            <div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-gray-900 mb-5 sm:mb-6">
                Recent Sessions
              </h2>

              <div className="space-y-3 sm:space-y-4 mb-5">
                {SESSIONS.map((session, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="w-full flex items-center gap-3 border border-gray-200 rounded-2xl p-4 hover:border-violet-200 active:bg-gray-50 transition-colors text-left"
                  >
                    <FiClock className="w-4.5 h-4.5 text-gray-400 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm sm:text-base font-semibold text-gray-900 truncate">
                        {session.title}
                      </p>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mt-0.5">
                        <span className="truncate">{session.tag}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300 shrink-0" />
                        <span className="whitespace-nowrap">
                          {session.time}
                        </span>
                      </div>
                    </div>
                    <FiArrowRight className="w-4 h-4 text-gray-400 shrink-0" />
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="w-full bg-violet-200 hover:bg-violet-300 active:bg-violet-300 transition-colors text-violet-900 text-sm font-semibold rounded-xl px-5 py-3.5 mb-5"
              >
                Browse History
              </button>

              <div className="h-1.5 rounded-full bg-gradient-to-r from-violet-300 to-violet-500 mb-5" />

              <div className="border border-gray-200 rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <FiAward className="w-4.5 h-4.5 text-gray-700" />
                  <span className="text-sm sm:text-base font-semibold text-gray-900">
                    Pro Features
                  </span>
                </div>

                <div className="space-y-3 mb-5">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    <span className="font-bold text-gray-900">
                      Image Analysis:
                    </span>{" "}
                    Upload screenshots of diagrams or code for instant
                    explanation.
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    <span className="font-bold text-gray-900">
                      Voice Mode:
                    </span>{" "}
                    Toggle interactive audio conversations for hands-free
                    learning.
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    <span className="font-bold text-gray-900">
                      Doc Sync:
                    </span>{" "}
                    Automatically links with your current active courses for
                    context.
                  </p>
                </div>

                <button
                  type="button"
                  className="w-full bg-violet-700 hover:bg-violet-800 active:bg-violet-900 transition-colors text-white text-sm font-semibold rounded-xl px-5 py-3.5 mb-5"
                >
                  Upgrade to Learner+
                </button>

                <p className="text-sm text-gray-500 text-center italic leading-relaxed mb-2">
                  "Studying with an AI tutor for 15 minutes a day increases
                  retention by up to 40%."
                </p>
                <p className="text-sm text-violet-600 font-medium text-center">
                  LearnAI Education Lab
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}