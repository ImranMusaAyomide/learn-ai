"use client";

import { useEffect, useState } from "react";
import CreateAccount from "../component/Createaccount";
import CourseLesson from "../component/Courselesson";
import Dashboard from "../component/Dashboard";
import LearningRoadmap from "../component/Learningroadmap";
import MyCourses from "../component/Mycourse";
import Signup from "../component/Signup";
import SelectGoal from "../component/Selectgoal";
import Aitutor from "../component/Aitutor";

type Step = "signup" | "create-account" | "goals" | "dashboard" | "learning-roadmap" | "my-courses" | "course-lesson" | "ai-tutor";

const STORAGE_KEY = "learnai-current-step";
const VALID_STEPS: Step[] = [
  "signup",
  "create-account",
  "goals",
  "dashboard",
  "learning-roadmap",
  "my-courses",
  "course-lesson",
  "ai-tutor",
];

export default function Home() {
  const [step, setStep] = useState<Step>("signup");

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const savedStep = window.localStorage.getItem(STORAGE_KEY) as Step | null;
    if (savedStep && VALID_STEPS.includes(savedStep)) {
      setStep(savedStep);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, step);
    }
  }, [step]);

  return (
    <div className="min-h-screen">
      {step === "signup" ? (
        <Signup
          onCreateAccount={() => setStep("create-account")}
          onContinueWithGoogle={() => setStep("goals")}
        />
      ) : step === "create-account" ? (
        <CreateAccount
          onGoToSignin={() => setStep("signup")}
          onContinueToGoals={() => setStep("goals")}
        />
      ) : step === "dashboard" ? (
        <Dashboard onNavigate={(view) => setStep(view as Step)} />
      ) : step === "learning-roadmap" ? (
        <LearningRoadmap onNavigate={(view) => setStep(view as Step)} />
      ) : step === "my-courses" ? (
        <MyCourses onNavigate={(view) => setStep(view as Step)} />
      ) : step === "course-lesson" ? (
        <CourseLesson onNavigate={(view) => setStep(view as Step)} />
      ) : step === "ai-tutor" ? (
        <Aitutor />
      ) : (
        <SelectGoal onContinueToDashboard={() => setStep("dashboard")} />
      )}
    </div>
  );
}
