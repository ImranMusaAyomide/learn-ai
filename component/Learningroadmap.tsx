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
  FiAward,
  FiList,
  FiClipboard,
  FiCopy,
  FiCheck,
  FiAperture,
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

const STATS = [
  { label: "Total Rewards", value: "12 Mastery Badges", icon: FiAward },
  { label: "Time Invested", value: "28.5 Hours", icon: FiClock },
  { label: "Remaining Lessons", value: "14 High-Value Tasks", icon: FiList },
];

const LESSONS = [
  {
    type: "Lecture",
    duration: "45 mins",
    title: "Introduction to Neural Networks",
    description: "Understanding the perceptron and backpropagation.",
    tags: ["Math", "Linear Algebra"],
    completed: true,
  },
  {
    type: "Lecture",
    duration: "45 mins",
    title: "Introduction to Neural Networks",
    description: "Understanding the perceptron and backpropagation.",
    tags: ["Math", "Linear Algebra"],
    completed: true,
  },
  {
    type: "Lecture",
    duration: "45 mins",
    title: "Introduction to Neural Networks",
    description: "Understanding the perceptron and backpropagation.",
    tags: ["Math", "Linear Algebra"],
    completed: true,
  },
  {
    type: "Lecture",
    duration: "45 mins",
    title: "Introduction to Neural Networks",
    description: "Understanding the perceptron and backpropagation.",
    tags: ["Math", "Linear Algebra"],
    completed: true,
  },
];

function Sidebar({
  onNavigate,
  activeItem = "learning-roadmap",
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

export default function LearningRoadmap({ onNavigate }: { onNavigate?: (view: string) => void }) {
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
            <FiMap className="w-4.5 h-4.5" />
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
          <Sidebar activeItem="learning-roadmap" onNavigate={(view) => onNavigate?.(view)} />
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
                activeItem="learning-roadmap"
                onNavigate={(view) => {
                  setSidebarOpen(false);
                  onNavigate?.(view);
                }}
              />
            </div>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 lg:py-10 space-y-7 lg:space-y-10 pb-16">
          {/* Header row */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8">
            <div className="flex-1">
              <p className="text-sm sm:text-base text-gray-500 mb-1.5 sm:mb-2">
                Current Learning Path
              </p>
              <h1 className="text-xl sm:text-2xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
                AI Mastery: From Zero to LLM Architect
              </h1>
            </div>

            <div className="bg-violet-600 rounded-2xl px-5 sm:px-6 py-5 w-full lg:w-96 relative overflow-hidden shrink-0">
              <p className="text-white font-semibold mb-3">Path Progress</p>
              <div className="w-full h-2 rounded-full bg-white/25 mb-2">
                <div
                  className="h-2 rounded-full bg-white"
                  style={{ width: "56%" }}
                />
              </div>
              <p className="text-xs text-violet-100">
                5 modules completed out of 9
              </p>
              <FiAperture className="w-8 h-8 text-white/50 absolute right-5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="border border-gray-200 rounded-2xl px-5 py-4 flex items-center gap-4"
                >
                  <Icon className="w-5 h-5 text-gray-700 shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500 mb-0.5">
                      {stat.label}
                    </p>
                    <p className="text-base sm:text-lg font-bold text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Phase section */}
          <div>
            <div className="flex items-start gap-3 mb-5 sm:mb-6">
              <FiClipboard className="w-6 h-6 text-gray-900 shrink-0 mt-1" />
              <div>
                <h2 className="text-lg sm:text-2xl font-extrabold text-gray-900 mb-1">
                  Phase 1: Foundations of Machine Learning
                </h2>
                <p className="text-sm sm:text-base text-gray-500">
                  Master the mathematical basics and core algorithms powering
                  modern AI.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative pl-8 sm:pl-12">
              <div className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 border-l-2 border-dashed border-gray-300" />

              <div className="space-y-5 sm:space-y-6">
                {LESSONS.map((lesson, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-8 sm:-left-12 top-5 sm:top-6 w-5 h-5 rounded-full bg-violet-600 flex items-center justify-center ring-4 ring-white">
                      <FiCheck className="w-3 h-3 text-white" strokeWidth={3} />
                    </span>

                    <div className="border border-gray-200 rounded-2xl p-4 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-2">
                            <span>{lesson.type}</span>
                            <span className="flex items-center gap-1.5">
                              <FiClock className="w-3.5 h-3.5" />
                              {lesson.duration}
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5">
                            {lesson.title}
                          </h3>
                          <p className="text-sm text-gray-500 mb-3 sm:mb-4">
                            {lesson.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {lesson.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs text-gray-400 bg-gray-50 rounded-full px-3 py-1.5"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <button
                          type="button"
                          className="flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-violet-600 active:text-violet-700 transition-colors shrink-0 sm:pt-1 py-1"
                        >
                          <FiCopy className="w-4 h-4" />
                          Review Content
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}