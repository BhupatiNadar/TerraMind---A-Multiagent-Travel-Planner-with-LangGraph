"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import AuthInput from "./AuthInput";

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Connect your FastAPI registration endpoint here.
    console.log({ email, password });
  }

  function handleGoogleSignup() {
    window.location.href = "http://localhost:8000/auth/google/login";
  }

  return (
    <div className="w-full max-w-[350px] rounded-[24px] border border-gray-100 bg-white p-5 shadow-[0_12px_45px_rgba(23,60,50,0.08)] sm:p-6">

      {/* Logo */}
      <Link href="/" className="mb-4 flex items-center gap-2">
        <Image
          src="/logo.png"
          alt="TerraMind Logo"
          width={34}
          height={34}
          className="h-8 w-8 object-contain"
          priority
        />

        <span className="text-lg font-bold tracking-tight text-[#173C32]">
          Terra<span className="text-[#D69B43]">Mind</span>
        </span>
      </Link>

      {/* Heading */}
      <div className="mb-4">
        <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C18B3C]">
          Start Your Journey
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-[#173C32]">
          Create Account
        </h1>

        <p className="mt-1 text-xs leading-5 text-gray-500">
          Join TerraMind and let AI plan your next adventure.
        </p>
      </div>

      {/* Signup Form */}
      <form onSubmit={handleSubmit} className="space-y-3">

        <AuthInput
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={setEmail}
          required
        />

        {/* Password */}
        <div>
          <AuthInput
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
            value={password}
            onChange={setPassword}
            required
          />

          <div className="mt-1 flex justify-end">
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-[10px] font-medium text-[#39745D] hover:text-[#173C32]"
            >
              {showPassword ? "Hide password" : "Show password"}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <AuthInput
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            required
          />

          <div className="mt-1 flex justify-end">
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="text-[10px] font-medium text-[#39745D] hover:text-[#173C32]"
            >
              {showConfirmPassword ? "Hide password" : "Show password"}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-xs font-medium text-red-600">
            {error}
          </p>
        )}

        {/* Create Account */}
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#20583F] px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#20583F]/15 transition-all hover:bg-[#17432F]"
        >
          Create Account →
        </button>

      </form>

      {/* Divider */}
      <div className="my-4 flex items-center gap-3">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-[10px] font-medium text-gray-400">
          OR CONTINUE WITH
        </span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      {/* Google Signup */}
      <button
        type="button"
        onClick={handleGoogleSignup}
        className="flex w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 transition-all hover:border-gray-300 hover:bg-gray-50"
      >
        <span className="text-base font-bold text-[#4285F4]">G</span>
        Continue with Google
      </button>

      {/* Login Link */}
      <p className="mt-4 text-center text-[11px] text-gray-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-bold text-[#20583F] hover:underline"
        >
          Sign in
        </Link>
      </p>

      {/* Footer */}
      <p className="mt-4 text-center text-[9px] text-gray-400">
        © 2026 TerraMind. Explore beyond boundaries.
      </p>

    </div>
  );
}