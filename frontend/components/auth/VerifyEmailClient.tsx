
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type VerificationStatus =
  | "loading"
  | "success"
  | "error";

interface ApiResponse {
  message?: string;
  detail?: string | Array<{ msg?: string }>;
}

export default function VerifyEmailClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const token = searchParams.get("token");

  const [verificationStatus, setVerificationStatus] =
    useState<VerificationStatus>("loading");

  const [message, setMessage] = useState("");

  const [email, setEmail] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState("");
  const [resendError, setResendError] = useState("");

  // Prevent duplicate API requests in React Strict Mode.
  const verificationStarted = useRef(false);

  useEffect(() => {
    // Missing token is handled directly during rendering.
    if (!token) return;

    if (verificationStarted.current) return;

    verificationStarted.current = true;

    async function verifyEmail() {
      try {
        const response = await fetch(
          `${API_URL}/api/v1/auth/verify-email`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ token }),
          }
        );

        const data: ApiResponse = await response
          .json()
          .catch(() => ({}));

        if (!response.ok) {
          const errorMessage =
            typeof data.detail === "string"
              ? data.detail
              : "Your verification link is invalid or has expired.";

          setMessage(errorMessage);
          setVerificationStatus("error");
          return;
        }

        setMessage(
          data.message ||
            "Your email has been verified successfully."
        );

        setVerificationStatus("success");
      } catch {
        setMessage(
          "Unable to connect to the server. Please try again."
        );

        setVerificationStatus("error");
      }
    }

    verifyEmail();
  }, [token]);

  async function handleResendVerification(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setResendLoading(true);
    setResendMessage("");
    setResendError("");

    try {
      const response = await fetch(
        `${API_URL}/api/v1/auth/resend-verification`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
          }),
        }
      );

      const data: ApiResponse = await response
        .json()
        .catch(() => ({}));

      if (!response.ok) {
        setResendError(
          typeof data.detail === "string"
            ? data.detail
            : "Unable to resend verification email. Please try again."
        );
        return;
      }

      setResendMessage(
        data.message ||
          "If an unverified account exists for this email, a verification email will be sent."
      );
    } catch {
      setResendError(
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setResendLoading(false);
    }
  }

  // Derive missing-token status instead of updating state in an effect.
  const isMissingToken = !token;

  return (
    <div className="w-full max-w-[400px] rounded-[24px] border border-gray-100 bg-white p-6 text-center shadow-[0_12px_45px_rgba(23,60,50,0.08)] sm:p-8">

      {/* Logo */}
      <Link
        href="/"
        className="mb-8 flex items-center justify-center gap-2"
      >
        <span className="text-xl font-bold tracking-tight text-[#173C32]">
          Terra<span className="text-[#D69B43]">Mind</span>
        </span>
      </Link>

      {/* Loading */}
      {!isMissingToken &&
        verificationStatus === "loading" && (
          <div className="py-6">
            <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-[#20583F]" />

            <h1 className="text-xl font-bold text-[#173C32]">
              Verifying your email...
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Please wait while we verify your TerraMind account.
            </p>
          </div>
        )}

      {/* Success */}
      {verificationStatus === "success" && !isMissingToken && (
        <div className="py-4">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
            ✓
          </div>

          <h1 className="text-2xl font-bold text-[#173C32]">
            Email Verified!
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            {message}
          </p>

          <button
            type="button"
            onClick={() => router.push("/login")}
            className="mt-7 w-full rounded-full bg-[#20583F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#17432F]"
          >
            Continue to Login →
          </button>
        </div>
      )}

      {/* Error / Missing Token */}
      {(verificationStatus === "error" || isMissingToken) && (
        <div className="py-3">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl text-red-600">
            !
          </div>

          <h1 className="text-xl font-bold text-[#173C32]">
            Verification Failed
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            {isMissingToken
              ? "No verification token was found in the link."
              : message}
          </p>

          <div className="my-7 h-px bg-gray-100" />

          <h2 className="text-left text-sm font-semibold text-[#173C32]">
            Request a new verification link
          </h2>

          <form
            onSubmit={handleResendVerification}
            className="mt-4 space-y-3 text-left"
          >
            <label
              htmlFor="resend-email"
              className="block text-xs font-medium text-gray-600"
            >
              Email Address
            </label>

            <input
              id="resend-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#39745D] focus:ring-2 focus:ring-[#39745D]/10"
            />

            {resendError && (
              <p role="alert" className="text-xs text-red-600">
                {resendError}
              </p>
            )}

            {resendMessage && (
              <p
                role="status"
                className="rounded-lg bg-green-50 p-3 text-xs leading-5 text-green-800"
              >
                {resendMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={resendLoading}
              className="w-full rounded-full bg-[#20583F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#17432F] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {resendLoading
                ? "Sending..."
                : "Resend Verification Email"}
            </button>
          </form>
        </div>
      )}

      <p className="mt-7 text-xs text-gray-400">
        © 2026 TerraMind. Explore beyond boundaries.
      </p>
    </div>
  );
}
