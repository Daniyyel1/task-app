
 

"use client";

import { supabase } from "@/app/task/page";
import React, { useState, FormEvent } from "react";


const LoginPage: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setErrorMessage("");

    try {
      if (isSignUp) {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });

        if (signUpError) {
          console.error("Error signing up:", signUpError.message);
          setErrorMessage(signUpError.message);
          return;
        }

        alert("Sign up successful! Please check your email to confirm.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          console.error("Error signing in:", error.message);
          setErrorMessage(error.message);
        } else {
          alert("Login successful!");
        }
      }
    } catch (error) {
      console.error("Unexpected error:", error);
      setErrorMessage("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <section>
      <div className="flex justify-center items-center bg-white h-screen">
        <div className="border border-white p-10 rounded-md bg-[#36d5d0] w-100 h-60">
          <form onSubmit={handleSubmit} className="flex flex-col space-y-3">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter your email"
              className="outline-0 border border-white rounded px-2 py-1 placeholder:text-sm"
              required
            />
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter password"
              className="outline-0 border border-white rounded px-2 py-1 placeholder:text-sm "
              required
            />
            {errorMessage && (
              <p className="text-red-400 text-sm text-center">{errorMessage}</p>
            )}
            <div className="flex flex-col items-center space-y-2 mt-3">
              <button
                type="submit"
                className="border border-white h-10 w-32 rounded-sm capitalize cursor-pointer hover:text-white transition"
              >
                {isSignUp ? "Sign Up" : "Sign In"}
              </button>
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-gray-300 text-sm hover:underline"
              >
                {isSignUp
                  ? "Already have an account? Sign in"
                  : "Don’t have an account? Sign up"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LoginPage;
