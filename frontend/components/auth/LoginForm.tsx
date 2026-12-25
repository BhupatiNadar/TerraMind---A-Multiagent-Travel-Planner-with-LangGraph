
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import AuthInput from "./AuthInput";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function LoginForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL.replace(/\/$/, "")}/api/v1/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            email: normalizedEmail,
            password,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const detail = data.detail;

        const errorMessage = Array.isArray(detail)
          ? detail.map((item: { msg?: string }) => item.msg || "Invalid input").join(", ")
          : typeof detail === "string"
            ? detail
            : "Unable to sign in. Please try again.";

        setError(errorMessage);
        return;
      }

      const accessToken = data.token?.access_token;

      if (!accessToken) {
        setError("Login succeeded, but the access token was missing.");
        return;
      }

      // Store the short-lived access token for this browser session.
      // The refresh token remains in the HttpOnly cookie managed by the backend.
      sessionStorage.setItem("terramind_access_token", accessToken);

      setSuccess("Login successful! Redirecting...");

      router.replace("/chat");
    } catch (err) {
      console.error("Login error:", err);
      setError(
        "Unable to connect to the server. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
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

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="mb-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs leading-5 text-red-700"
        >
          {error}

          {error.toLowerCase().includes("verify your email") && (
            <p className="mt-1">
              Check your inbox for the verification email. You can also request
              another verification email from the verification page.
            </p>
          )}
        </div>
      )}

      {/* Success message */}
      {success && (
        <div
          role="status"
          className="mb-3 rounded-xl border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-700"
        >
          {success}
        </div>
      )}

      {/* Login form */}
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

        <div className="flex justify-end py-0.5 text-[11px]">
          <Link
            href="/forgot-password"
            className="font-semibold text-[#39745D] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#20583F] px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#20583F]/15 transition-all hover:bg-[#17432F] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In →"}
        </button>
      </form>

      {/* Signup link */}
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
