import React, { useState } from "react";
import {
  FiArrowRight,
  FiAward,
  FiBookOpen,
  FiCheck,
  FiGlobe,
  FiMonitor,
  FiTrendingUp,
} from "react-icons/fi";

const LearnAILogo = "/learnai-logo.svg";

const GOALS = [
  {
    id: "career-growth",
    title: "Career Growth",
    description:
      "Upskill for your current role, prepare for a promotion, or pivot toward a higher-paying opportunity.",
    icon: FiTrendingUp,
  },
  {
    id: "digital-skills",
    title: "Digital Skills",
    description:
      "Master ML tools, coding, data analysis, and modern software to stay competitive in the digital economy.",
    icon: FiMonitor,
  },
  {
    id: "academic-excellence",
    title: "Academic Excellence",
    description:
      "Deepen your understanding of core subjects, prepare for exams, or acquire new theoretical knowledge.",
    icon: FiBookOpen,
  },
  {
    id: "language-mastery",
    title: "Language Mastery",
    description:
      "Build conversational fluency with AI-powered conversation practice and structured learning paths.",
    icon: FiGlobe,
  },
  {
    id: "certifications",
    title: "Certifications",
    description:
      "Earn industry-recognized credentials and professional certifications employers actually look for.",
    icon: FiAward,
  },
];

type SelectGoalProps = {
  onContinueToDashboard?: () => void;
};

export default function SelectGoal({ onContinueToDashboard }: SelectGoalProps) {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const selected = GOALS.find((g) => g.id === selectedGoal);

  const handleContinue = () => {
    if (selected && onContinueToDashboard) {
      onContinueToDashboard();
    }
  };

  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      <div className="flex-1 px-5 pt-8 pb-28">
        <div className="w-full max-w-2xl mx-auto">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <img
              src={LearnAILogo}
              alt="LearnAI logo"
              className="w-7 h-7 shrink-0"
            />
            <span className="text-lg font-bold text-violet-600">
              LearnAI
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">
            What is your primary goal?
          </h1>
          <p className="text-sm text-gray-500 text-center leading-relaxed mb-8 px-2">
            Choose the path that best fits your learning ambitions. Our
            AI will tailor your entire journey based on this choice.
          </p>

          {/* Goal cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {GOALS.map((goal, index) => {
              const isActive = goal.id === selectedGoal;
              const Icon = goal.icon;
              const isLastOdd =
                GOALS.length % 2 === 1 && index === GOALS.length - 1;

              return (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => setSelectedGoal(goal.id)}
                  aria-pressed={isActive}
                  className={`text-left rounded-xl border p-5 transition-colors ${
                    isLastOdd ? "sm:col-span-2" : ""
                  } ${
                    isActive
                      ? "bg-violet-600 border-violet-600"
                      : "bg-white border-gray-200 hover:border-violet-200"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center mb-4 ${
                      isActive ? "bg-white/15" : "bg-violet-50"
                    }`}
                  >
                    <Icon
                      className={`w-4.5 h-4.5 ${
                        isActive ? "text-white" : "text-violet-600"
                      }`}
                    />
                  </div>

                  <h3
                    className={`text-base font-semibold mb-1.5 ${
                      isActive ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {goal.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed mb-4 ${
                      isActive ? "text-violet-100" : "text-gray-500"
                    }`}
                  >
                    {goal.description}
                  </p>

                  <div
                    className={`flex items-center gap-1.5 text-sm font-medium ${
                      isActive ? "text-white" : "text-violet-600"
                    }`}
                  >
                    {isActive ? (
                      <>
                        <FiCheck className="w-4 h-4" />
                        Selected
                      </>
                    ) : (
                      "Select"
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sticky footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-5 py-4">
        <div className="w-full max-w-2xl mx-auto flex items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            {selected ? (
              <>
                You&apos;ve selected{" "}
                <span className="font-semibold text-gray-900">
                  {selected.title}
                </span>
              </>
            ) : (
              "Choose a goal to continue"
            )}
          </p>
          <button
            type="button"
            onClick={handleContinue}
            disabled={!selected}
            className={`flex items-center justify-center gap-2 transition-colors text-white font-medium text-sm rounded-lg px-5 py-2.5 shrink-0 ${
              selected
                ? "bg-violet-600 active:bg-violet-700 hover:bg-violet-700"
                : "bg-violet-300 cursor-not-allowed"
            }`}
          >
            Continue to Next
            <FiArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}