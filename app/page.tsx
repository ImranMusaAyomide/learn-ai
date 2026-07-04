"use client";

import { useState } from "react";
import CreateAccount from "../component/Createaccount";
import Dashboard from "../component/Dashboard";
import Signup from "../component/Signup";
import SelectGoal from "../component/Selectgoal";

type Step = "signup" | "create-account" | "goals" | "dashboard";

export default function Home() {
  const [step, setStep] = useState<Step>("signup");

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
        <Dashboard />
      ) : (
        <SelectGoal onContinueToDashboard={() => setStep("dashboard")} />
      )}
    </div>
  );
}
