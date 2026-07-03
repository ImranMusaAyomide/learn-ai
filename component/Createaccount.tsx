"use client";

import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { FiArrowRight, FiEye, FiEyeOff } from "react-icons/fi";

const LearnAILogo = "/learnai-logo.svg";

type CreateAccountProps = {
  onGoToSignin?: () => void;
  onContinueToGoals?: () => void;
};

export default function CreateAccount({
  onGoToSignin,
  onContinueToGoals,
}: CreateAccountProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="min-h-screen w-full bg-white px-5 pt-8 pb-10">
      <div className="w-full max-w-md mx-auto">
        <div className="flex items-center justify-center gap-2 mb-6">
          <img src={LearnAILogo} alt="LearnAI logo" className="w-30 shrink-0" />
        </div>

        <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">
          Create your Account
        </h1>
        <p className="text-sm text-gray-500 text-center leading-relaxed mb-6 px-2">
          Join 50,000+ adult learners leveling up their careers with
          personalized AI roadmaps.
        </p>

        <div className="flex flex-col gap-3 mb-4">
          <button
            type="button"
            onClick={onContinueToGoals}
            className="w-full flex items-center justify-center gap-2 bg-violet-600 active:bg-violet-700 transition-colors text-white text-sm font-medium rounded-lg py-3"
          >
            <FcGoogle size={18} className="bg-white rounded-full shrink-0" />
            Continue with Google
          </button>
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 bg-violet-50 active:bg-violet-100 transition-colors text-gray-800 text-sm font-medium rounded-lg py-3 border border-violet-100"
          >
            <FaGithub size={18} color="#181717" className="shrink-0" />
            Continue with GitHub
          </button>
        </div>

        <p className="text-xs text-gray-400 text-center mb-6">Or email</p>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            onContinueToGoals?.();
          }}
        >
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Enter your legal name"
              className="w-full rounded-lg border border-gray-200 px-3.5 py-3 text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              className="w-full rounded-lg border border-gray-200 px-3.5 py-3 text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                className="w-full rounded-lg border border-gray-200 px-3.5 py-3 pr-11 text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 active:text-gray-600 p-1"
              >
                {showPassword ? (
                  <FiEyeOff className="w-4 h-4" />
                ) : (
                  <FiEye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                className="w-full rounded-lg border border-gray-200 px-3.5 py-3 pr-11 text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((v) => !v)}
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 active:text-gray-600 p-1"
              >
                {showConfirmPassword ? (
                  <FiEyeOff className="w-4 h-4" />
                ) : (
                  <FiEye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <label className="flex items-start gap-2 pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-gray-300 text-violet-600 focus:ring-violet-500"
            />
            <span className="text-xs text-gray-500 leading-relaxed">
              By continuing, you agree to LearnAI&apos;s Terms of Service and{" "}
              <a href="#" className="text-violet-600 hover:underline">
                Privacy Policy
              </a>
              .
            </span>
          </label>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-violet-600 active:bg-violet-700 transition-colors text-white font-medium text-base rounded-lg py-3.5 mt-2"
          >
            Continue to Goals
            <FiArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-sm text-gray-500 text-center mt-6">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onGoToSignin}
            className="text-violet-600 font-medium hover:underline"
          >
            Log in
          </button>
        </p>
      </div>
    </div>
  );
}