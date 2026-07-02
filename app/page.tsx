"use client";

import { useState } from "react";
import CreateAccount from "../component/Createaccount";
import Signup from "../component/Signup";

export default function Home() {
  const [showSignup, setShowSignup] = useState(true);

  return (
    <div className="min-h-screen">
      {showSignup ? (
        <Signup onCreateAccount={() => setShowSignup(false)} />
      ) : (
        <CreateAccount onGoToSignin={() => setShowSignup(true)} />
      )}
    </div>
  );
}
