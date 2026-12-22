
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type TripStatus = "Upcoming" | "Completed" | "Cancelled";

type Trip = {
  id: number;
  destination: string;
  country: string;
  dates: string;
  budget: string;
  travellers: number;
  status: TripStatus;
  emoji: string;
  description: string;
};

const trips: Trip[] = [
  {
    id: 1,
    destination: "Tokyo",
    country: "Japan",
    dates: "12 Jan - 19 Jan, 2027",
    budget: "₹1,50,000",
    travellers: 2,
    status: "Upcoming",
    emoji: "🇯🇵",
    description: "Explore Japanese culture, technology and cuisine.",
  },
  {
    id: 2,
    destination: "Goa",
    country: "India",
    dates: "05 Dec - 08 Dec, 2026",
    budget: "₹25,000",
    travellers: 3,
    status: "Completed",
    emoji: "🇮🇳",
    description: "Relax on beaches and explore local attractions.",
  },
  {
    id: 3,
    destination: "Bali",
    country: "Indonesia",
    dates: "20 Nov - 27 Nov, 2026",
    budget: "₹85,000",
    travellers: 2,
    status: "Completed",
    emoji: "🇮🇩",
    description: "Discover tropical landscapes and island culture.",
  },
  {
    id: 4,
    destination: "Dubai",
    country: "UAE",
    dates: "15 Feb - 20 Feb, 2027",
    budget: "₹95,000",
    travellers: 2,
    status: "Cancelled",
    emoji: "🇦🇪",
    description: "Experience modern architecture and desert adventures.",
  },
];

const filters = ["All Trips", "Upcoming", "Completed", "Cancelled"];

export default function MyTrips() {
  const [activeFilter, setActiveFilter] = useState("All Trips");

  const filteredTrips = useMemo(() => {
    if (activeFilter === "All Trips") return trips;

    return trips.filter((trip) => trip.status === activeFilter);
  }, [activeFilter]);

  return (
    <main className="min-h-screen bg-[#080D19] text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <Link href="/" className="text-2xl font-bold">
          Terra<span className="text-emerald-400">Mind</span>
        </Link>

        <Link
          href="/dashboard"
          className="text-sm text-gray-400 transition hover:text-white"
        >
          ← Dashboard
        </Link>
      </nav>

      <div className="mx-auto max-w-7xl px-5 py-12 md:px-10">

        {/* Heading */}
        <section className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
              Your travel collection
            </p>

            <h1 className="text-3xl font-bold md:text-5xl">
              My Trips
            </h1>

            <p className="mt-4 text-sm text-gray-400">
              All your adventures, organized in one place.
            </p>
          </div>

          <Link
            href="/plan-trip"
            className="rounded-xl bg-emerald-400 px-6 py-4 text-center text-sm font-bold text-gray-950 transition hover:bg-emerald-300"
          >
            + Plan New Trip
          </Link>
        </section>

        {/* Stats */}
        <section className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { label: "Total Trips", value: trips.length },
            {
              label: "Upcoming",
              value: trips.filter((t) => t.status === "Upcoming").length,
            },
            {
              label: "Completed",
              value: trips.filter((t) => t.status === "Completed").length,
            },
            {
              label: "Cancelled",
              value: trips.filter((t) => t.status === "Cancelled").length,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-[#101827] p-5"
            >
              <p className="text-sm text-gray-500">{stat.label}</p>
              <h2 className="mt-3 text-3xl font-bold">{stat.value}</h2>
            </div>
          ))}
        </section>

        {/* Filters */}
        <section className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold">Your Adventures</h2>

            <span className="text-sm text-gray-500">
              {filteredTrips.length} trips found
            </span>
          </div>

          <div className="mb-8 flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-xl border px-5 py-3 text-sm font-medium transition ${
                  activeFilter === filter
                    ? "border-emerald-400 bg-emerald-400/10 text-emerald-400"
                    : "border-white/10 text-gray-400 hover:border-white/30 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Trip Cards */}
          {filteredTrips.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {filteredTrips.map((trip) => (
                <article
                  key={trip.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#101827] transition hover:border-emerald-400/30"
                >
                  <div className="flex h-36 items-center justify-center bg-gradient-to-br from-emerald-950 to-[#17253A]">
                    <span className="text-7xl">{trip.emoji}</span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold">
                          {trip.destination}, {trip.country}
                        </h3>
                        <p className="mt-2 text-xs text-gray-500">
                          {trip.dates}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                          trip.status === "Upcoming"
                            ? "bg-emerald-400/10 text-emerald-400"
                            : trip.status === "Completed"
                              ? "bg-blue-400/10 text-blue-400"
                              : "bg-red-400/10 text-red-400"
                        }`}
                      >
                        {trip.status}
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-6 text-gray-400">
                      {trip.description}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                      <div>
                        <p className="text-xs text-gray-500">Budget</p>
                        <p className="mt-2 text-sm font-semibold">
                          {trip.budget}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">Travellers</p>
                        <p className="mt-2 text-sm font-semibold">
                          {trip.travellers} People
                        </p>
                      </div>
                    </div>

                    <Link
                      href={`/my-trips/${trip.id}`}
                      className="mt-6 block rounded-xl border border-emerald-400/30 py-3 text-center text-sm font-semibold text-emerald-400 transition hover:bg-emerald-400 hover:text-gray-950"
                    >
                      View Itinerary →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#101827] px-5 py-16 text-center">
              <div className="text-5xl">🧳</div>
              <h3 className="mt-5 text-xl font-bold">
                No trips found
              </h3>
              <p className="mt-3 text-sm text-gray-400">
                You don't have any trips in this category yet.
              </p>
              <Link
                href="/plan-trip"
                className="mt-6 inline-block rounded-xl bg-emerald-400 px-6 py-3 text-sm font-bold text-gray-950"
              >
                Plan a Trip
              </Link>
            </div>
          )}
        </section>

        <footer className="mt-16 border-t border-white/10 pt-6 text-center text-xs text-gray-600">
          TerraMind © 2026 · Explore the world intelligently.
        </footer>
      </div>
    </main>
  );
}
