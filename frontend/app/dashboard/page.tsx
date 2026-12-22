
import Link from "next/link";

const stats = [
  { label: "Total Trips", value: "08", icon: "🌍" },
  { label: "Countries Planned", value: "05", icon: "🗺️" },
  { label: "Upcoming Trips", value: "02", icon: "✈️" },
];

const recentTrips = [
  {
    destination: "Tokyo, Japan",
    dates: "12 Jan - 19 Jan, 2027",
    budget: "₹1,50,000",
    status: "Upcoming",
    emoji: "🇯🇵",
  },
  {
    destination: "Goa, India",
    dates: "05 Dec - 08 Dec, 2026",
    budget: "₹25,000",
    status: "Completed",
    emoji: "🇮🇳",
  },
  {
    destination: "Bali, Indonesia",
    dates: "20 Nov - 27 Nov, 2026",
    budget: "₹85,000",
    status: "Completed",
    emoji: "🇮🇩",
  },
];

const navigation = [
  { name: "Overview", icon: "⌂", href: "/dashboard" },
  { name: "Plan a Trip", icon: "✈", href: "/plan-trip" },
  { name: "My Trips", icon: "🧳", href: "/my-trips" },
  { name: "Settings", icon: "⚙", href: "/settings" },
];

export default function Dashboard() {
  return (
    <main className="flex min-h-screen bg-[#080D19] text-white">

      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-[#0B1220] p-6 md:flex">

        <Link href="/" className="mb-12 text-2xl font-bold">
          Terra<span className="text-emerald-400">Mind</span>
        </Link>

        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                item.name === "Overview"
                  ? "bg-emerald-400/10 font-semibold text-emerald-400"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5">
          <div className="mb-3 text-2xl">🧠</div>
          <h3 className="font-semibold">Travel smarter</h3>
          <p className="mt-2 text-xs leading-6 text-gray-400">
            Let your AI agents handle your next travel plan.
          </p>
          <Link
            href="/plan-trip"
            className="mt-4 block rounded-lg bg-emerald-400 py-2 text-center text-sm font-semibold text-gray-950 hover:bg-emerald-300"
          >
            Start Planning
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <section className="min-w-0 flex-1">

        {/* Header */}
        <header className="flex items-center justify-between border-b border-white/10 px-5 py-5 md:px-10">

          <div>
            <h1 className="text-xl font-bold md:text-2xl">
              Dashboard
            </h1>
            <p className="mt-1 text-xs text-gray-500 md:text-sm">
              Your personal travel workspace
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/settings"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5"
            >
              ⚙
            </Link>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400 font-bold text-gray-950">
              U
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="mx-auto max-w-7xl space-y-10 px-5 py-8 md:px-10 md:py-12">

          {/* Welcome */}
          <section className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm text-emerald-400">
                Welcome back 👋
              </p>

              <h2 className="text-3xl font-bold md:text-4xl">
                Ready for your next adventure?
              </h2>

              <p className="mt-3 text-sm text-gray-400">
                Discover destinations and plan your journey with AI.
              </p>
            </div>

            <Link
              href="/plan-trip"
              className="shrink-0 rounded-xl bg-emerald-400 px-6 py-4 text-center text-sm font-bold text-gray-950 transition hover:bg-emerald-300"
            >
              + Create New Trip
            </Link>
          </section>

          {/* Statistics */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-[#101827] p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-400">
                    {stat.label}
                  </p>
                  <span className="text-2xl">{stat.icon}</span>
                </div>

                <h3 className="mt-5 text-3xl font-bold">
                  {stat.value}
                </h3>
              </div>
            ))}
          </section>

          {/* AI Planner Banner */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-r from-[#102C29] to-[#101827] p-7 md:p-10">
            <div className="relative z-10 max-w-2xl">
              <span className="text-sm font-semibold text-emerald-400">
                ✦ YOUR AI TRAVEL COMPANION
              </span>

              <h2 className="mt-4 text-2xl font-bold md:text-3xl">
                Where would you like to go next?
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                Tell TerraMind your destination, budget and preferences.
                Our specialized AI agents will collaborate to create
                your personalized travel itinerary.
              </p>

              <Link
                href="/plan-trip"
                className="mt-7 inline-block rounded-xl bg-emerald-400 px-6 py-3 text-sm font-bold text-gray-950 hover:bg-emerald-300"
              >
                Plan with AI →
              </Link>
            </div>

            <div className="pointer-events-none absolute -right-8 -top-10 text-[180px] opacity-10">
              🌍
            </div>
          </section>

          {/* Recent Trips */}
          <section>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  Recent Trips
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Your travel planning history
                </p>
              </div>

              <Link
                href="/my-trips"
                className="text-sm font-medium text-emerald-400 hover:text-emerald-300"
              >
                View All →
              </Link>
            </div>

            <div className="space-y-4">
              {recentTrips.map((trip) => (
                <div
                  key={trip.destination}
                  className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#101827] p-5 transition hover:border-emerald-400/30 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/5 text-3xl">
                      {trip.emoji}
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        {trip.destination}
                      </h3>
                      <p className="mt-2 text-xs text-gray-500">
                        {trip.dates}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <div>
                      <p className="text-xs text-gray-500">Budget</p>
                      <p className="mt-1 text-sm font-semibold">
                        {trip.budget}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        trip.status === "Upcoming"
                          ? "bg-emerald-400/10 text-emerald-400"
                          : "bg-gray-400/10 text-gray-400"
                      }`}
                    >
                      {trip.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-white/10 pt-6 text-center text-xs text-gray-600">
            TerraMind © 2026 · Explore the world intelligently.
          </footer>

        </div>
      </section>
    </main>
  );
}
