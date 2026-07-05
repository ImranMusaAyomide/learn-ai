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
  FiCheck,
  FiChevronRight,
  FiUser,
  FiFlag,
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

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1757898023680-df17835d6b18?q=80&w=1600&auto=format&fit=crop";

const CHIP_IMAGE =
  "https://images.unsplash.com/photo-1744640326166-433469d102f2?q=80&w=1200&auto=format&fit=crop";

const BREADCRUMB = ["My Courses", "Neural Network Foundations", "3.4 Backpropagation"];

const OBJECTIVES = [
  "Understand the Chain Rule in Calculus context",
  "Calculate Partial Derivatives for specific layers",
  "Implement a basic Gradient Descent loop",
  "Identify Common Pitfalls: Vanishing Gradients",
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

export default function CourseLesson({ onNavigate }: { onNavigate?: (view: string) => void }) {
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
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 lg:py-10 space-y-6 lg:space-y-8 pb-16 max-w-4xl">
          {/* Header */}
          <div>
            <p className="text-sm sm:text-base text-gray-500 mb-1.5">
              Current Learning Path
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              Immersive Classroom View
            </h1>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500">
              {BREADCRUMB.map((crumb, idx) => (
                <React.Fragment key={crumb}>
                  {idx > 0 && (
                    <FiChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  )}
                  <span
                    className={
                      idx === BREADCRUMB.length - 1
                        ? "text-gray-700"
                        : "text-gray-500"
                    }
                  >
                    {crumb}
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <img
            src={HERO_IMAGE}
            alt="Neural network module visual"
            className="w-full h-56 sm:h-80 lg:h-96 object-cover rounded-2xl"
          />

          {/* Module chip */}
          <span className="inline-block text-xs sm:text-sm font-medium text-violet-700 bg-violet-50 rounded-full px-4 py-2">
            Module 3: Neural Networks
          </span>

          {/* Title + badge */}
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-xl sm:text-3xl font-extrabold text-gray-900 leading-snug">
              Understanding Backpropagation in Modern AI
            </h2>
            <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-violet-600 flex items-center justify-center shrink-0">
              <FiCheck className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={3} />
            </span>
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm sm:text-base text-gray-700">
            <span className="flex items-center gap-2">
              <FiUser className="w-4.5 h-4.5 text-violet-600" />
              Dr. Aris Thorne
            </span>
            <span className="flex items-center gap-2">
              <FiClock className="w-4.5 h-4.5 text-violet-600" />
              28 mins
            </span>
            <span className="flex items-center gap-2">
              <FiFlag className="w-4.5 h-4.5 text-violet-600" />
              Intermediate Level
            </span>
          </div>

          {/* Intro paragraph */}
          <p className="text-sm sm:text-lg text-gray-800 leading-relaxed">
            Backpropagation is the backbone of modern deep learning. In this
            lesson, we explore how gradients are calculated and propagated
            backward through the network to update weights and minimize loss
            functions.
          </p>

          {/* Core objectives */}
          <div className="border border-gray-200 rounded-2xl p-5 sm:p-6">
            <h3 className="flex items-center gap-2.5 text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-5">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-600 shrink-0" />
              Core Objectives
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {OBJECTIVES.map((objective) => (
                <div key={objective} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-violet-600 flex items-center justify-center shrink-0 mt-0.5">
                    <FiCheck className="w-3 h-3 text-white" strokeWidth={3} />
                  </span>
                  <p className="text-sm sm:text-base text-gray-700 leading-snug">
                    {objective}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mathematical intuition */}
          <div>
            <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-3">
              The Mathematical Intuition
            </h3>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
              When we talk about backpropagation, we are essentially talking
              about how a small change in a specific weight affects the total
              error of the model. We use the partial derivative of the cost
              function with respect to the weight.
            </p>
            <p className="text-base sm:text-lg font-bold text-gray-900 mb-4 break-words">
              ∂C/∂w = (∂C/∂a) * (∂a/∂z) * (∂z/∂w)
            </p>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              By applying this chain rule iteratively from the output layer
              back to the input, we can efficiently compute gradients for
              every parameter in the network, regardless of how many millions
              of parameters it contains.
            </p>
          </div>

          {/* Practical implementation */}
          <div>
            <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-3">
              Practical Implementation
            </h3>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              In frameworks like PyTorch or TensorFlow, this process is
              automated through "autograd" systems. However, understanding
              the manual calculation ensures you can debug complex
              architectures when training stalls or gradients explode.
            </p>
          </div>

          {/* Quiz CTA */}
          <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-stretch">
            <img
              src={CHIP_IMAGE}
              alt="AI chip visual"
              className="w-full sm:w-64 h-48 sm:h-auto object-cover rounded-2xl shrink-0"
            />
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                Ready to test your knowledge?
              </h3>
              <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-4">
                Complete the interactive quiz to unlock the next chapter in
                the Neural Networks track.
              </p>
              <button
                type="button"
                className="w-full sm:w-fit bg-violet-600 hover:bg-violet-700 active:bg-violet-800 transition-colors text-white text-sm font-medium rounded-xl px-6 py-3.5"
              >
                Take Module Quiz
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}