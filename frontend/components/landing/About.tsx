const agents = [
  {
    number: "01",
    name: "Flight Agent",
    role: "FLIGHT DISCOVERY",
    description: "Explores available flight options around your destination, dates, and preferences.",
    color: "text-cyan-200",
    border: "border-cyan-300/25",
    glow: "bg-cyan-300",
  },
  {
    number: "02",
    name: "Hotel Agent",
    role: "STAY RESEARCH",
    description: "Looks for accommodations that fit the needs and priorities you share.",
    color: "text-teal-200",
    border: "border-teal-300/25",
    glow: "bg-teal-300",
  },
  {
    number: "03",
    name: "Planning Agent",
    role: "TRIP COORDINATION",
    description: "Coordinates the planning details into a clear, personalized itinerary.",
    color: "text-indigo-200",
    border: "border-indigo-300/25",
    glow: "bg-indigo-300",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#0B1220] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="pointer-events-none absolute -right-36 top-12 h-96 w-96 rounded-full bg-cyan-400/[0.07] blur-[120px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-200">Meet your AI travel team</p>
          <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl lg:text-5xl">
            Different roles. <span className="text-slate-400">One connected plan.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300/75 sm:text-base">
            TerraMind coordinates specialized agents, each focused on a different part of your trip, so the pieces come together in one place.
          </p>
        </div>

        <div className="relative grid gap-4 md:grid-cols-3 md:gap-5">
          <div className="absolute left-[17%] right-[17%] top-8 hidden h-px bg-gradient-to-r from-cyan-300/35 via-teal-300/35 to-indigo-300/35 md:block" />
          {agents.map((agent) => (
            <article key={agent.name} className="relative rounded-2xl border border-white/[0.1] bg-[#111C2E]/75 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#152338] sm:p-7">
              <div className="mb-7 flex items-center justify-between">
                <span className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border ${agent.border} bg-[#111C2E] text-xs font-semibold ${agent.color}`}>
                  <span className={`absolute inset-2 rounded-full ${agent.glow} opacity-[0.12] blur-sm`} />
                  <span className="relative">{agent.number}</span>
                </span>
                <span className="text-[9px] font-semibold tracking-[0.16em] text-slate-400">{agent.role}</span>
              </div>
              <h3 className="text-xl font-semibold tracking-[-0.03em]">{agent.name}</h3>
              <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-300/70">{agent.description}</p>
              <div className="mt-6 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-[11px] text-slate-300/75">
                <span className={`h-1.5 w-1.5 rounded-full ${agent.glow}`} />
                A specialized part of the team
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-3">
          <span className="text-xs font-medium text-slate-400">Coordinated by TerraMind</span>
          <span className="hidden text-cyan-200/50 sm:inline" aria-hidden="true">→</span>
          <span className="rounded-full border border-cyan-200/15 bg-cyan-200/[0.06] px-4 py-2 text-xs font-medium text-cyan-100">
            Your complete travel itinerary
          </span>
        </div>
      </div>
    </section>
  );
}
