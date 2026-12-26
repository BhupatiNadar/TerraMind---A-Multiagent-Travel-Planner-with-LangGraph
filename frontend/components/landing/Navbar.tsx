"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface User {
  id?: number | string;
  name: string;
  email: string;
}

const links = [
  { href: "/", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#about", label: "About" },
];

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/+$/, "");

// User Dropdown
function UserDropdown({
  user,
  onLogout,
}: {
  user: User;
  onLogout: () => void;
}) {
  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 transition hover:border-cyan-300/40 hover:bg-white/[0.08] [&::-webkit-details-marker]:hidden">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-300/15 text-sm font-bold text-cyan-300">
          {user.name?.charAt(0).toUpperCase() || "U"}
        </span>

        <span className="max-w-[110px] truncate text-sm font-semibold text-slate-100">
          {user.name.split(" ")[0]}
        </span>

        <svg
          className="h-4 w-4 text-slate-400 transition-transform group-open:rotate-180"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="m7 10 5 5 5-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </summary>

      <div className="absolute right-0 top-14 z-50 w-64 rounded-2xl border border-white/10 bg-[#111C2E] p-3 shadow-2xl shadow-black/40">
        <div className="border-b border-white/10 px-3 py-3">
          <p className="truncate text-sm font-bold text-white">
            {user.name}
          </p>

          <p className="mt-1 truncate text-xs text-slate-400">
            {user.email}
          </p>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-400/10"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path
              d="M10 17l5-5-5-5M15 12H3m9-8h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          Log out
        </button>
      </div>
    </details>
  );
}

// Get Started Button
function GetStartedButton({
  mobile = false,
}: {
  mobile?: boolean;
}) {
  return (
    <Link
      href="/chat"
      className={
        mobile
          ? "m-1 flex items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-4 text-base font-bold text-[#07131B] transition hover:bg-cyan-200"
          : "inline-flex items-center gap-3 rounded-full bg-cyan-300 px-8 py-4 text-[16px] font-bold text-[#07131B] shadow-lg shadow-cyan-300/10 transition duration-200 hover:-translate-y-1 hover:bg-cyan-200 hover:shadow-cyan-300/20"
      }
    >
      Get started

      <span aria-hidden="true" className="text-lg">
        ↗
      </span>
    </Link>
  );
}

export default function Navbar() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Check current authentication session
  useEffect(() => {
    let cancelled = false;

    async function checkSession() {
      try {
        let accessToken = sessionStorage.getItem(
          "terramind_access_token"
        );

        if (!accessToken) return;

        // Verify existing access token
        let response = await fetch(`${API_URL}/api/v1/auth/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          credentials: "include",
          cache: "no-store",
        });

        // Refresh token if access token expired
        if (response.status === 401) {
          const refreshResponse = await fetch(
            `${API_URL}/api/v1/auth/refresh`,
            {
              method: "POST",
              credentials: "include",
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          if (!refreshResponse.ok) {
            sessionStorage.removeItem("terramind_access_token");
            return;
          }

          const refreshData = await refreshResponse.json();

          accessToken =
            refreshData.access_token ??
            refreshData.token?.access_token ??
            refreshData.data?.access_token;

          if (!accessToken) {
            sessionStorage.removeItem("terramind_access_token");
            return;
          }

          sessionStorage.setItem(
            "terramind_access_token",
            accessToken
          );

          // Verify using new access token
          response = await fetch(`${API_URL}/api/v1/auth/me`, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
            credentials: "include",
            cache: "no-store",
          });
        }

        if (!response.ok) {
          sessionStorage.removeItem("terramind_access_token");
          return;
        }

        const data = await response.json();

        const currentUser = data.user ?? data.data?.user ?? data;

        if (
          currentUser?.name &&
          currentUser?.email &&
          !cancelled
        ) {
          setUser({
            id: currentUser.id,
            name: currentUser.name,
            email: currentUser.email,
          });
        }
      } catch (error) {
        console.error("Session verification failed:", error);
      } finally {
        if (!cancelled) {
          setAuthLoading(false);
        }
      }
    }

    checkSession();

    return () => {
      cancelled = true;
    };
  }, []);

  // Logout
  const handleLogout = async () => {
    const accessToken = sessionStorage.getItem(
      "terramind_access_token"
    );

    try {
      await fetch(`${API_URL}/api/v1/auth/logout`, {
        method: "POST",
        credentials: "include",
        headers: accessToken
          ? { Authorization: `Bearer ${accessToken}` }
          : {},
      });
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      sessionStorage.removeItem("terramind_access_token");

      setUser(null);

      router.replace("/login");
      router.refresh();
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0B1220]/90 px-5 backdrop-blur-xl sm:px-8">

      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[120px] max-w-7xl items-center justify-between"
      >

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/logo.png"
            alt="TerraMind"
            width={500}
            height={300}
            priority
            unoptimized
            className="h-[100px] w-[260px] max-w-none object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[17px] font-semibold text-slate-300/90 transition-colors duration-200 hover:text-cyan-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-7 md:flex">

          {authLoading ? (
            <div className="h-10 w-28 animate-pulse rounded-full bg-white/10" />
          ) : user ? (
            <UserDropdown
              user={user}
              onLogout={handleLogout}
            />
          ) : (
            <Link
              href="/login"
              className="text-[17px] font-semibold text-slate-200 transition-colors hover:text-cyan-300"
            >
              Log in
            </Link>
          )}

          {/* Always visible after authentication check */}
          {!authLoading && <GetStartedButton />}

        </div>

        {/* Mobile Navigation */}
        <details className="group relative md:hidden">

          <summary className="flex h-12 w-12 cursor-pointer list-none items-center justify-center rounded-xl border border-white/10 text-slate-100 transition hover:border-cyan-300/40 hover:bg-white/[0.06] [&::-webkit-details-marker]:hidden">

            <span className="sr-only">
              Open navigation menu
            </span>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-7 w-7"
              aria-hidden="true"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

          </summary>

          <div className="absolute right-0 top-16 z-50 w-[min(21rem,calc(100vw-2rem))] rounded-2xl border border-white/10 bg-[#111C2E] p-4 shadow-2xl shadow-black/40">

            <div className="flex flex-col gap-1">

              {/* Mobile Links */}
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-5 py-4 text-base font-semibold text-slate-200 transition hover:bg-white/[0.06] hover:text-cyan-300"
                >
                  {link.label}
                </Link>
              ))}

              <div className="my-3 border-t border-white/10" />

              {/* Mobile Authentication */}
              {authLoading ? (
                <div className="h-12 animate-pulse rounded-xl bg-white/10" />
              ) : user ? (
                <div className="px-2 py-2">
                  <UserDropdown
                    user={user}
                    onLogout={handleLogout}
                  />
                </div>
              ) : (
                <Link
                  href="/login"
                  className="rounded-xl px-5 py-4 text-base font-semibold text-slate-200 transition hover:bg-white/[0.06] hover:text-cyan-300"
                >
                  Log in
                </Link>
              )}

              {/* Mobile Get Started */}
              {!authLoading && <GetStartedButton mobile />}

            </div>
          </div>

        </details>

      </nav>
    </header>
  );
}