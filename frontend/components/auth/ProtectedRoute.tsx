
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/+$/, "");

const ACCESS_TOKEN_KEY = "terramind_access_token";

interface ProtectedRouteProps {
  children: ReactNode;
}

interface AuthResponse {
  token?: {
    access_token?: string;
  };
  access_token?: string;
}

export const instant = false;

export default function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function checkAuthentication() {
      try {
        let accessToken = sessionStorage.getItem(ACCESS_TOKEN_KEY);

        // Validate the existing access token.
        let meResponse = accessToken
          ? await fetch(`${API_URL}/api/v1/auth/me`, {
              method: "GET",
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
              credentials: "include",
              cache: "no-store",
            })
          : null;

        // If missing or expired, attempt to refresh it.
        if (!meResponse || meResponse.status === 401) {
          const refreshResponse = await fetch(
            `${API_URL}/api/v1/auth/refresh`,
            {
              method: "POST",
              credentials: "include",
              cache: "no-store",
            }
          );

          if (!refreshResponse.ok) {
            sessionStorage.removeItem(ACCESS_TOKEN_KEY);
            router.replace("/login");
            return;
          }

          const refreshData =
            (await refreshResponse.json()) as AuthResponse;

          accessToken =
            refreshData.token?.access_token ??
            refreshData.access_token ??
            null;

          if (!accessToken) {
            throw new Error(
              "Refresh response did not contain an access token."
            );
          }

          sessionStorage.setItem(ACCESS_TOKEN_KEY, accessToken);

          // Validate the newly refreshed access token.
          meResponse = await fetch(`${API_URL}/api/v1/auth/me`, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
            credentials: "include",
            cache: "no-store",
          });
        }

        if (!meResponse.ok) {
          sessionStorage.removeItem(ACCESS_TOKEN_KEY);
          router.replace("/login");
          return;
        }

        if (isMounted) {
          setIsAuthorized(true);
        }
      } catch (err) {
        console.error("Authentication check failed:", err);

        if (isMounted) {
          setError(
            "Unable to verify your session. Please check your connection and try again."
          );
        }
      } finally {
        if (isMounted) {
          setIsChecking(false);
        }
      }
    }

    checkAuthentication();

    return () => {
      isMounted = false;
    };
  }, [router]);

  if (isChecking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b1220]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-emerald-400 border-t-transparent" />
          <p className="text-sm text-slate-400">
            Verifying your session...
          </p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b1220] px-6">
        <div className="max-w-sm text-center">
          <p className="mb-4 text-sm text-red-400">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-600"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  if (!isAuthorized) {
    return null;
  }

  return <>{children}</>;
}
