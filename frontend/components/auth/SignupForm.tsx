
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import AuthInput from "./AuthInput";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface SignupResponse {
  message?: string;
  detail?: string | Array<{ msg?: string }>;
}

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (name.trim().length < 2 || name.trim().length > 100) {
      setError("Name must contain 2–100 characters.");
      return;
    }

    if (password.length < 8 || password.length > 128) {
      setError("Password must contain 8–128 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/v1/auth/signup`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
          }),
        }
      );

      const data: SignupResponse = await response
        .json()
        .catch(() => ({}));

      if (!response.ok) {
        let errorMessage = "Something went wrong. Please try again.";

        if (typeof data.detail === "string") {
          errorMessage = data.detail;
        } else if (Array.isArray(data.detail)) {
          errorMessage =
            data.detail
              .map((item) => item.msg)
              .filter(Boolean)
              .join(", ") || errorMessage;
        }

        setError(errorMessage);
        return;
      }

      setSuccess(
        data.message ||
          "Account created successfully! Please check your email to verify your account."
      );

      setPassword("");
      setConfirmPassword("");
    } catch {
      setError(
        "Unable to connect to the server. Please check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleGoogleSignup() {
    window.location.href = `${API_URL}/auth/google/login`;
  }

  return (
    <div className="mx-auto w-full max-w-[320px] rounded-[26px] border border-gray-100 bg-white p-4 shadow-[0_12px_40px_rgba(23,60,50,0.08)]">

      {/* Logo */}
      <Link href="/" className="mb-2 flex items-center gap-2">
        <Image
          src="/logo.png"
          alt="TerraMind Logo"
          width={30}
          height={30}
          className="h-7 w-7 object-contain"
          priority
        />

        <span className="text-lg font-bold tracking-tight text-[#173C32]">
          Terra<span className="text-[#D69B43]">Mind</span>
        </span>
      </Link>

      {/* Heading */}
      <div className="mb-2">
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
      <form onSubmit={handleSubmit} className="space-y-2">

        <AuthInput
          label="Full Name"
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={setName}
          required
        />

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

          <div className="flex justify-end">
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

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="text-[10px] font-medium text-[#39745D] hover:text-[#173C32]"
            >
              {showConfirmPassword ? "Hide password" : "Show password"}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-2 text-xs font-medium text-red-600"
          >
            {error}
          </p>
        )}

        {/* Success Message */}
        {success && (
          <div
            role="status"
            className="rounded-lg bg-green-50 p-3 text-xs leading-5 text-green-800"
          >
            <p className="font-semibold">Account created!</p>
            <p className="mt-1">{success}</p>
            <p className="mt-1">
              Please verify your email before signing in.
            </p>
          </div>
        )}

        {/* Create Account */}
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#20583F] px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#20583F]/15 transition-all hover:bg-[#17432F] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating Account..." : "Create Account →"}
        </button>
      </form>

      {/* Divider */}
      <div className="my-2.5 flex items-center gap-3">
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
      <p className="mt-3 text-center text-[11px] text-gray-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-bold text-[#20583F] hover:underline"
        >
          Sign in
        </Link>
      </p>

      {/* Footer */}
      <p className="mt-2 text-center text-[9px] text-gray-400">
        © 2026 TerraMind. Explore beyond boundaries.
      </p>

    </div>
  );
}
