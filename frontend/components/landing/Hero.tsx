import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-[#0B1220] px-5 py-20 sm:px-8 lg:min-h-[700px] lg:px-10"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=88"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220] via-[#0B1220]/90 to-[#0B1220]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-transparent to-[#0B1220]/25" />
      </div>

      <div className="pointer-events-none absolute -left-36 top-24 h-80 w-80 rounded-full bg-cyan-400/[0.08] blur-[100px]" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1fr_0.82fr]">
        <div className="tm-reveal max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-[#111C2E]/75 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-100 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_12px_rgba(45,212,191,0.8)]" />
            Travel planning, intelligently coordinated
          </div>
          <h1 className="text-balance text-[clamp(3.1rem,7vw,5.8rem)] font-semibold leading-[0.99] tracking-[-0.065em] text-white">
            Your journey.
            <span className="mt-2 block text-cyan-200">Planned by intelligence.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-slate-200/80 sm:text-lg sm:leading-8">
            TerraMind brings flight, stay, and itinerary planning together with
            specialized AI agents that work in concert around your preferences.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/plan-trip"
              className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-cyan-300 px-7 text-sm font-semibold text-[#07131B] shadow-[0_10px_40px_rgba(56,189,248,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              Start planning
              <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-7 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/10"
            >
              Explore how it works
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-xs text-slate-200/75">
            <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />Flight discovery</span>
            <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-teal-300" />Hotel recommendations</span>
            <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-white/70" />Personal itineraries</span>
          </div>
        </div>

        <div className="tm-reveal relative mx-auto hidden w-full max-w-[470px] lg:block" style={{ animationDelay: "160ms" }}>
          <div className="absolute -inset-8 rounded-[2.5rem] border border-white/[0.08] rotate-[-5deg]" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#111C2E]/65 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.4)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.19em] text-cyan-200/80">Your trip workspace</p>
                <p className="mt-1 text-sm font-medium text-white">A journey taking shape</p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full border border-teal-300/20 bg-teal-300/[0.08] px-2.5 py-1 text-[10px] font-medium text-teal-100">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-300" /> Coordinating
              </span>
            </div>
            <div className="relative my-5 overflow-hidden rounded-2xl">
              <Image
                src="/AboutBackground.png"
                alt="A bright, imaginative view of destinations around the world"
                width={1672}
                height={938}
                sizes="(min-width: 1024px) 430px, 100vw"
                className="h-[210px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081521]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-xs text-white/75">A world of possibilities</p>
                <p className="mt-1 text-lg font-semibold tracking-tight">Where will you go?</p>
              </div>
              <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-[#0B1220]/50 px-3 py-1 text-[10px] text-white/90 backdrop-blur">01 / 03 agents</span>
            </div>
            <div className="space-y-2.5">
              {[
                { label: "Flight Agent", detail: "Exploring flight options", color: "bg-cyan-300" },
                { label: "Hotel Agent", detail: "Matching your stay preferences", color: "bg-teal-300" },
                { label: "Planning Agent", detail: "Bringing it all together", color: "bg-indigo-300" },
              ].map((agent) => (
                <div key={agent.label} className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.035] px-3.5 py-3">
                  <span className={`h-2 w-2 rounded-full ${agent.color}`} />
                  <span className="min-w-0 flex-1 text-xs font-medium text-white">{agent.label}</span>
                  <span className="text-[10px] text-slate-300/65">{agent.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}