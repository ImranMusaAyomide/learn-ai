import React, { useState } from "react";
import {
  Search,
  Bell,
  Sparkles,
  LayoutGrid,
  Milestone,
  Flame,
  Timer,
  BookOpen,
  Activity,
  FileCheck2,
  Settings,
  LogOut,
  Menu,
  X,
  Award,
  Medal,
  Flower2,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  YAxis,
} from "recharts";

const NAV_ITEMS = [
  { label: "Dashboard", key: "dashboard", icon: LayoutGrid },
  { label: "Learning RoadMap", key: "learning-roadmap", icon: Milestone },
  { label: "My Courses", key: "my-courses", icon: Flame },
  { label: "AI Tutor", key: "ai-tutor", icon: Timer },
  { label: "Study Planner", key: "study-planner", icon: BookOpen },
  { label: "Analytics Dashboard", key: "analytics", icon: Activity },
  { label: "Certificates", key: "certificates", icon: FileCheck2 },
];

const CHART_DATA = [
  { day: "Mon", value: 4 },
  { day: "Tue", value: 5 },
  { day: "Wed", value: 4 },
  { day: "Thu", value: 3 },
  { day: "Fri", value: 5.5 },
];

function Sidebar({
  onNavigate,
  activeItem = "dashboard",
}: {
  onNavigate?: (view: string) => void;
  activeItem?: string;
}) {
  return (
    <div className="flex h-full flex-col">
      <h2 className="text-2xl font-extrabold text-gray-900 px-1 mb-6 hidden lg:block">
        Workspace
      </h2>

      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate?.(item.key)}
              className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                activeItem === item.key
                  ? "bg-violet-600 text-white"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Icon className="w-4.5 h-4.5 shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
              {activeItem === item.key && (
                <span className="w-2 h-2 rounded-full bg-white/70" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="pt-4 mt-4 border-t border-gray-100 space-y-1">
        <button
          type="button"
          className="w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <Settings className="w-4.5 h-4.5" />
          Account Settings
        </button>
        <button
          type="button"
          className="w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-rose-500 hover:bg-rose-50 transition-colors"
        >
          <LogOut className="w-4.5 h-4.5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}

function CircularProgress({ value = 56, size = 140, stroke = 14 }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x="50%"
        y="46%"
        textAnchor="middle"
        fontSize="28"
        fontWeight="700"
        fill="#FFFFFF"
      >
        {value}
      </text>
      <text
        x="50%"
        y="64%"
        textAnchor="middle"
        fontSize="11"
        fill="rgba(255,255,255,0.8)"
      >
        Progress
      </text>
    </svg>
  );
}

export default function Dashboard({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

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
          <Menu className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <img
            src="/learnai-logo.svg"
            alt="LearnAI logo"
            className="h-9 w-auto"
          />
        </div>

        <div className="flex-1 hidden md:flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2.5 max-w-xl">
          <Search className="w-4.5 h-4.5 text-gray-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search courses, skills, or AI prompts..."
            className="bg-transparent w-full text-sm placeholder-gray-400 focus:outline-none"
            aria-label="Search dashboard"
          />
        </div>

        <div className="ml-auto flex items-center gap-3 lg:gap-5 shrink-0">
          <button
            type="button"
            aria-label="Notifications"
            className="hidden sm:inline-flex text-gray-700"
          >
            <Bell className="w-5 h-5" />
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
        <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2.5">
          <Search className="w-4.5 h-4.5 text-gray-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search courses, skills, or AI prompts..."
            className="bg-transparent w-full text-sm placeholder-gray-400 focus:outline-none"
            aria-label="Search dashboard"
          />
        </div>
      </div>

      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 px-6 py-8 border-r border-gray-100 min-h-[calc(100vh-73px)]">
          <Sidebar activeItem="dashboard" onNavigate={(view) => onNavigate?.(view)} />
        </aside>

        {/* Mobile sidebar drawer */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div
              className="absolute inset-0 bg-black/30"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="relative w-72 bg-white h-full px-6 py-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xl font-extrabold text-gray-900">
                  Workspace
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close menu"
                  className="p-1 text-gray-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <Sidebar
                activeItem="dashboard"
                onNavigate={(view) => {
                  setSidebarOpen(false);
                  onNavigate?.(view);
                }}
              />
            </div>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
          {searchQuery.trim() && (
            <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600">
              Showing search results for “{searchQuery.trim()}”.
            </div>
          )}

          {/* Welcome row */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-1.5">
                Welcome back, Sarah! 👋
              </h1>
              <p className="text-sm sm:text-base text-gray-500">
                You have 2 lessons left to hit your weekly milestone.
              </p>
            </div>

            <div className="flex items-center gap-6 sm:gap-10">
              <div>
                <p className="text-sm text-gray-500 mb-1">Today</p>
                <p className="text-2xl font-extrabold text-gray-900">32m</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Goal</p>
                <p className="text-2xl font-extrabold text-gray-900">45m</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate?.("ai-tutor")}
                className="hidden sm:flex items-center gap-2 bg-violet-600 hover:bg-violet-700 transition-colors text-white text-sm font-medium rounded-xl px-5 py-3 whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                Ask AI Tutor
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate?.("ai-tutor")}
            className="sm:hidden w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 transition-colors text-white text-sm font-medium rounded-xl px-5 py-3"
          >
            <Sparkles className="w-4 h-4" />
            Ask AI Tutor
          </button>

          {/* Course spotlight + Daily goal */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-violet-600 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row gap-5">
              <img
                src="/cat.svg"
                alt="Advanced Prompt Engineering course thumbnail"
                className="w-full sm:w-48 h-48 object-cover rounded-xl shrink-0"
              />

              <div className="flex-1 flex flex-col">
                <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                  Advanced Prompt Engineering
                </h2>
                <p className="text-sm text-violet-100 leading-relaxed mb-4">
                  Master the art of structured communication with LLMs using
                  Chain-of-Thought and Few-Shot prompting techniques.
                </p>

                <div className="mt-auto">
                  <div className="w-full h-2 rounded-full bg-white/25 mb-1.5">
                    <div
                      className="h-2 rounded-full bg-white"
                      style={{ width: "68%" }}
                    />
                  </div>
                  <p className="text-xs text-violet-100 mb-4">
                    68% Complete
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      className="bg-white text-violet-700 text-sm font-semibold rounded-lg px-4 py-2.5 hover:bg-violet-50 transition-colors"
                    >
                      Resume Lesson 4
                    </button>
                    <button
                      type="button"
                      className="text-sm font-medium text-white/90 hover:text-white transition-colors"
                    >
                      Course Syllabus
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Daily goal */}
            <div className="bg-violet-600 rounded-2xl p-5 sm:p-6 flex flex-col">
              <div className="flex items-center gap-2 mb-1.5">
                <Sparkles className="w-4 h-4 text-white" />
                <span className="text-sm font-semibold text-white">
                  Daily Goal
                </span>
              </div>
              <p className="text-xs text-violet-100 mb-4">
                Target: 45 mins study time
              </p>

              <div className="flex justify-center mb-4">
                <CircularProgress value={56} />
              </div>

              <div className="space-y-3 mt-auto">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-white">
                    <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                    Lessons (3/4)
                  </div>
                  <span className="text-violet-100">On Track</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-white">
                    <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                    Study Time (34m)
                  </div>
                  <span className="text-violet-100">11m left</span>
                </div>
              </div>
            </div>
          </div>

          {/* Insights + streak/certificates */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 border border-gray-200 rounded-2xl p-5 sm:p-6">
              <h3 className="text-lg font-extrabold text-gray-900 mb-1">
                Study Insights
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Learning intensity per day
              </p>
              <div className="h-56 sm:h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CHART_DATA} margin={{ left: -20 }}>
                    <CartesianGrid
                      vertical={false}
                      strokeDasharray="4 4"
                      stroke="#E5E7EB"
                    />
                    <YAxis
                      domain={[1, 8]}
                      ticks={[1, 2, 3, 4, 5, 6, 7, 8]}
                      tick={{ fontSize: 12, fill: "#9CA3AF" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Bar dataKey="value" fill="#7C3AED" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="bg-violet-600 rounded-2xl p-5 sm:p-6 relative overflow-hidden">
                <p className="text-sm text-violet-100 mb-1">
                  Learning Streak
                </p>
                <p className="text-3xl font-extrabold text-white mb-1">
                  14 Days
                </p>
                <p className="text-sm text-violet-100">
                  New Personal Record!
                </p>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1 opacity-60">
                  <Flower2 className="w-8 h-8 text-white" />
                  <Flower2 className="w-8 h-8 text-white" />
                </div>
              </div>

              <div className="border border-gray-200 rounded-2xl p-5 sm:p-6 relative">
                <p className="text-sm text-gray-500 mb-1">
                  Certificates Earned
                </p>
                <p className="text-3xl font-extrabold text-gray-900 mb-1">
                  08
                </p>
                <p className="text-sm text-gray-500">
                  Next milestone in 3 courses
                </p>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 flex gap-2 text-gray-900">
                  <Medal className="w-7 h-7" />
                  <Award className="w-7 h-7" />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}