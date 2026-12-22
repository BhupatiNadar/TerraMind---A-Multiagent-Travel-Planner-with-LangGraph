import Link from "next/link";

export default function Footer() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0B1220] px-5 py-20 text-center text-white sm:px-8 sm:py-24 lg:px-10">
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-[120px]" />
        </div>
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-200">Your next journey starts here</p>
        <h2 className="mx-auto max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl lg:text-5xl">
          Your next adventure starts with a smarter plan.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300/75 sm:text-base">
          Bring your destination, dates, and ideas. Let TerraMind help you make sense of the journey ahead.
        </p>
        <Link
          href="/plan-trip"
          className="mt-8 inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-cyan-300 px-7 text-sm font-semibold text-[#07131B] transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
        >
          Start planning <span aria-hidden="true">→</span>
        </Link>
      </section>

      <footer className="border-t border-white/[0.08] bg-[#080E19] px-5 py-12 text-white sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold tracking-[-0.04em]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/[0.09] text-sm text-cyan-200">✦</span>
              Terra<span className="text-cyan-300">Mind</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
              An AI-powered travel planning experience where specialized agents coordinate the details of your journey.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-200">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li><a href="#features" className="transition hover:text-white">Features</a></li>
              <li><a href="#how-it-works" className="transition hover:text-white">How it works</a></li>
              <li><a href="#about" className="transition hover:text-white">AI agents</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-200">Get started</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li><Link href="/plan-trip" className="transition hover:text-white">Plan a trip</Link></li>
              <li><Link href="/login" className="transition hover:text-white">Log in</Link></li>
              <li><Link href="/signup" className="transition hover:text-white">Create an account</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-200">Project</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href="https://github.com/BhupatiNadar/TerraMind---A-Multiagent-Travel-Planner-with-LangGraph"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 TerraMind. All rights reserved.</p>
          <p>Thoughtful travel planning, powered by AI.</p>
        </div>
      </footer>
    </>
  );
}