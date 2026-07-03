import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaMicrosoft } from "react-icons/fa";
import { FiArrowRight, FiCheck } from "react-icons/fi";

const LearnAILogo = "/learnai-logo.svg";
const TogetherImg = "/together.svg";

type SignupProps = {
  onCreateAccount?: () => void;
  onContinueWithGoogle?: () => void;
};

export default function Signup({
  onCreateAccount,
  onContinueWithGoogle,
}: SignupProps) {
  return (
    <div className="min-h-screen w-full flex bg-white">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-16 py-12 bg-[#F3E9E4] relative">
        <div className="max-w-md">
          <span className="inline-block text-sm font-medium text-violet-600 bg-violet-100 px-3 py-1 rounded-full mb-6">
            The Future of Learning
          </span>

          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">
            Master the Future{" "}
            <span className="text-violet-600">of Work</span> with AI.
          </h1>

          <p className="text-gray-600 text-base leading-relaxed mb-8">
            Unlock personalized career roadmaps, real-time AI tutoring, and
            industry-recognized certifications designed for the modern
            professional.
          </p>

          <div className="relative rounded-2xl overflow-hidden shadow-lg">
            <img
              src={TogetherImg}
              alt="Team collaborating around a table"
              className="w-full h-64 object-cover"
            />

            <div className="absolute -bottom-5 left-4 bg-white rounded-xl shadow-md px-4 py-2.5 flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-violet-600">
                <FiCheck className="w-3 h-3 text-white" strokeWidth={3} />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] text-gray-500">Course Completed</p>
                <p className="text-sm font-semibold text-gray-900">
                  Prompt Engineering 101
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 mb-8">
            <img src={LearnAILogo} alt="LearnAI logo" className="w-40" />
          </div>

          <h2 className="text-2xl font-bold text-violet-600 mb-2">
            Welcome to LearnAI
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            Join over 250,000+ professionals advancing their careers through
            AI-accelerated education.
          </p>

          <button
            type="button"
            onClick={onCreateAccount}
            className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 transition-colors text-white font-medium text-sm rounded-lg py-3 mb-3"
          >
            Create Free Account
            <FiArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            className="w-full bg-violet-50 hover:bg-violet-100 transition-colors text-violet-700 font-medium text-sm rounded-lg py-3 mb-6"
          >
            Sign In
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">Or continue with</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex items-center justify-center gap-3 mb-8">
            <button
              type="button"
              aria-label="Continue with Google"
              onClick={onContinueWithGoogle}
              className="w-11 h-11 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <FcGoogle size={18} />
            </button>
            <button
              type="button"
              aria-label="Continue with GitHub"
              className="w-11 h-11 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <FaGithub size={18} color="#181717" />
            </button>
            <button
              type="button"
              aria-label="Continue with Microsoft"
              className="w-11 h-11 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <FaMicrosoft size={18} color="#5E5E5E" />
            </button>
          </div>

          <p className="text-xs text-gray-400 text-center leading-relaxed">
            By continuing, you agree to LearnAI&apos;s Terms of Service
            <br /> and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}