
import Link from "next/link";

const features = [
  {
    icon: "✈️",
    title: "Smart Flight Search",
    description:
      "Discover flight options that match your destination, budget and travel dates.",
  },
  {
    icon: "🏨",
    title: "Hotel Recommendations",
    description:
      "Find suitable accommodations based on your preferences and budget.",
  },
  {
    icon: "🧠",
    title: "AI-Powered Planning",
    description:
      "Multiple AI agents collaborate to create a practical travel itinerary.",
  },
  {
    icon: "🗺️",
    title: "Personalized Itinerary",
    description:
      "Get a structured travel plan with destinations and daily activities.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080D19] text-white">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Terra<span className="text-emerald-400">Mind</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
          <a href="#features" className="hover:text-white">
            Features
          </a>
          <a href="#about" className="hover:text-white">
            About
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm text-gray-300 hover:text-white"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-gray-950 transition hover:bg-emerald-300"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 text-center md:py-36">
        <div className="pointer-events-none absolute left-1/2 top-10 -z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[100px]" />

        <div className="relative mx-auto max-w-4xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-300">
            <span>✦</span>
            Powered by Multi-Agent AI
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Your Journey.
            <br />
            <span className="text-emerald-400">
              Intelligently Planned.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Meet your intelligent travel companion. TerraMind uses
            collaborative AI agents to discover flights, find hotels
            and create personalized travel itineraries.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/plan-trip"
              className="rounded-xl bg-emerald-400 px-8 py-4 font-semibold text-gray-950 transition hover:bg-emerald-300"
            >
              Plan Your Trip →
            </Link>

            <a
              href="#features"
              className="rounded-xl border border-white/10 px-8 py-4 font-medium text-gray-300 transition hover:bg-white/5"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            What makes us different
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Everything you need to travel smarter
          </h2>

          <p className="mt-4 text-gray-400">
            One intelligent platform. Multiple specialized AI agents.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-emerald-400/40"
            >
              <div className="mb-6 text-4xl">{feature.icon}</div>

              <h3 className="mb-3 text-lg font-semibold">
                {feature.title}
              </h3>

              <p className="text-sm leading-7 text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="mx-auto max-w-5xl px-6 py-24 text-center"
      >
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-400">
          Travel meets intelligence
        </p>

        <h2 className="text-3xl font-bold md:text-5xl">
          More than a travel search engine.
          <span className="text-emerald-400">
            {" "}Your AI travel team.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
          TerraMind brings together specialized AI agents that
          collaborate to understand your travel requirements,
          research available options and generate a complete
          travel experience.
        </p>

        <Link
          href="/plan-trip"
          className="mt-10 inline-block rounded-xl bg-emerald-400 px-8 py-4 font-semibold text-gray-950 hover:bg-emerald-300"
        >
          Start Planning →
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">
          <p>
            © 2026 TerraMind. Built with AI.
          </p>
          <p>
            Explore the world. Think intelligently.
          </p>
        </div>
      </footer>
    </main>
  );
}

