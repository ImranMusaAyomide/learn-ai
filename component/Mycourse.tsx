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
  FiAperture,
  FiCheck,
  FiSliders,
  FiFilter,
  FiArrowRight,
  FiStar,
} from "react-icons/fi";
import { FaFire } from "react-icons/fa";

const NAV_ITEMS = [
  { label: "Dashboard", key: "dashboard", icon: FiGrid },
  { label: "Learning RoadMap", key: "learning-roadmap", icon: FiMap },
  { label: "My Courses", key: "my-courses", icon: FaFire },
  { label: "AI Tutor", key: "ai-tutor", icon: FiClock },
  { label: "Study Planner", key: "study-planner", icon: FiBookOpen },
  { label: "Analytics Dashboard", key: "analytics", icon: FiActivity },
  { label: "Certificates", key: "certificates", icon: FiCheckSquare },
];

const COURSE_IMAGE =
  "https://images.unsplash.com/photo-1757898023680-df17835d6b18?q=80&w=800&auto=format&fit=crop";

const COURSES = Array.from({ length: 9 }).map((_, i) => ({
  id: i,
  title: "Mastering Neural Networks: From Basics to Advanced Architectures",
  duration: "24h 15m",
  modules: "12 Modules",
}));

const FILTERS = [
  { label: "Active", count: 3 },
  { label: "Completed", count: 3 },
  { label: "Saved", count: null },
];

function Sidebar({
  onNavigate,
  activeItem = "my-courses",
}: {
  onNavigate?: (view: string) => void;
  activeItem?: string;
}) {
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
              onClick={() => onNavigate?.(item.key)}
              className={`w-full flex items-center gap-3 rounded-xl px-4 py-3.5 lg:py-3 text-sm font-medium transition-colors ${
                activeItem === item.key
                  ? "bg-violet-600 text-white"
                  : "text-gray-700 hover:bg-gray-50 active:bg-gray-100"
              }`}
            >
              <Icon className="w-4.5 h-4.5 shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
              {activeItem === item.key && (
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

export default function MyCourses({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Active");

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
            <FaFire className="w-4 h-4" />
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
          <Sidebar activeItem="my-courses" onNavigate={(view) => onNavigate?.(view)} />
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
              <Sidebar
                activeItem="my-courses"
                onNavigate={(view) => {
                  setSidebarOpen(false);
                  onNavigate?.(view);
                }}
              />
            </div>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 lg:py-10 space-y-6 lg:space-y-8 pb-16">
          {/* Header row */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8">
            <div className="flex-1">
              <p className="text-sm sm:text-base text-gray-500 mb-1.5 sm:mb-2">
                Current Learning Path
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-2">
                My Learning Journey
              </h1>
              <p className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-2xl">
                Manage your educational portfolio, track active progress, and
                revisit completed milestones with AI-driven insights.
              </p>
            </div>

            <div className="bg-violet-600 rounded-2xl px-6 py-5 w-full lg:w-72 relative overflow-hidden shrink-0">
              <p className="text-3xl font-extrabold text-white mb-1">12</p>
              <p className="text-sm text-violet-100">Total Earned</p>
              <FiAperture className="w-9 h-9 text-white/50 absolute right-5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Filters row */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {FILTERS.map((filter) => {
                const isActive = filter.label === activeFilter;
                return (
                  <button
                    key={filter.label}
                    type="button"
                    onClick={() => setActiveFilter(filter.label)}
                    className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-violet-50 text-violet-700 border border-violet-200"
                        : "bg-rose-50/60 text-gray-700 border border-transparent hover:bg-rose-50"
                    }`}
                  >
                    {filter.label}
                    {filter.count !== null && (
                      <span className="text-xs font-semibold text-violet-600">
                        {filter.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex-1 flex items-center gap-3">
              <div className="flex-1 flex items-center gap-2.5 border border-gray-200 rounded-xl px-4 py-2.5 min-w-[180px]">
                <FiSearch className="w-4 h-4 text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search Courses"
                  className="bg-transparent w-full text-sm placeholder-gray-400 focus:outline-none"
                />
              </div>
              <button
                type="button"
                aria-label="Sort"
                className="hidden sm:flex items-center justify-center w-11 h-11 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 shrink-0"
              >
                <FiSliders className="w-4.5 h-4.5" />
              </button>
              <button
                type="button"
                aria-label="Filter"
                className="hidden sm:flex items-center justify-center w-11 h-11 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 shrink-0"
              >
                <FiFilter className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Course grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {COURSES.map((course) => (
              <div
                key={course.id}
                className="border border-gray-200 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative">
                  <img
                    src={COURSE_IMAGE}
                    alt="Mastering Neural Networks course cover"
                    className="w-full h-44 sm:h-48 object-cover"
                  />
                </div>

                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 leading-snug">
                      {course.title}
                    </h3>
                    <span className="w-6 h-6 rounded-full bg-violet-600 flex items-center justify-center shrink-0">
                      <FiCheck className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs sm:text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1.5">
                      <FiClock className="w-3.5 h-3.5 text-violet-500" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiGrid className="w-3.5 h-3.5 text-violet-500" />
                      {course.modules}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate?.("course-lesson")}
                    className="mt-auto w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 active:bg-violet-800 transition-colors text-white text-sm font-medium rounded-lg py-2.5"
                  >
                    Continue Learning
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* AI tutor prompt */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8 pt-2">
            <div className="flex-1">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                Stuck on a concept?
              </h3>
              <div className="flex items-start gap-2.5">
                <FiStar className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                <p className="text-sm text-gray-500 leading-relaxed">
                  Your AI Tutor has analyzed your current course progress. Ask
                  a specific question about Mastering Neural Networks to
                  clear your mental blocks instantly.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="w-full lg:w-auto flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 active:bg-violet-800 transition-colors text-white text-sm font-medium rounded-xl px-6 py-3.5 shrink-0"
            >
              Open AI Tutor
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}