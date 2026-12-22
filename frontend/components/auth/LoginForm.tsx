
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import AuthInput from "./AuthInput";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log({ email, password, rememberMe });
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
          Welcome Back
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-[#173C32]">
          Sign in
        </h1>

        <p className="mt-1 text-xs leading-5 text-gray-500">
          Continue your journey with your personal AI travel assistant.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-2.5">

        <AuthInput
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={setEmail}
          required
        />

        <div>
          <AuthInput
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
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

        {/* Remember & Forgot */}
        <div className="flex items-center justify-between gap-2 py-0.5 text-[11px]">
          <label className="flex cursor-pointer items-center gap-1.5 text-gray-600">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-3 w-3 accent-[#276348]"
            />
            Remember me
          </label>

          <Link
            href="/forgot-password"
            className="font-semibold text-[#39745D] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* Sign In */}
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#20583F] px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#20583F]/15 transition-all hover:bg-[#17432F]"
        >
          Sign In →
        </button>

      </form>

      {/* Divider */}
      <div className="my-3.5 flex items-center gap-3">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-[9px] font-medium uppercase tracking-wider text-gray-400">
          Or continue with
        </span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      {/* Google */}
      <button
        type="button"
        className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
      >
        <span className="text-base font-bold text-[#4285F4]">G</span>
        Continue with Google
      </button>

      {/* Register */}
      <p className="mt-4 text-center text-[11px] text-gray-500">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-bold text-[#20583F] hover:underline"
        >
          Create account
        </Link>
      </p>

      {/* Footer */}
      <p className="mt-3 text-center text-[9px] text-gray-400">
        © 2026 TerraMind. Explore beyond boundaries.
      </p>

    </div>
  );
}
