import Image from "next/image";

const reasons = [
  "Specialized agents focus on distinct parts of trip planning.",
  "Flight and stay research is considered alongside your preferences.",
  "A planning agent coordinates the details into a connected itinerary.",
  "Your budget and priorities stay part of the planning context.",
  "Spend less time switching between disconnected research.",
];

export default function WhyTerraMind() {
  return (
    <section id="why-terramind" className="bg-[#F4F7FB] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative">
          <div className="absolute -inset-3 rounded-[2rem] border border-[#DDE5EF] rotate-[-3deg]" />
          <div className="relative overflow-hidden rounded-[1.65rem] bg-[#0B1220] shadow-[0_24px_70px_rgba(11,18,32,0.18)]">
            <Image
              src="/FeatureLandigpage.png"
              alt="A global route connecting destinations across the world"
              width={1680}
              height={945}
              sizes="(min-width: 1024px) 480px, 100vw"
              className="h-[280px] w-full object-cover sm:h-[360px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081521]/90 via-[#081521]/15 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-100">One connected experience</p>
              <p className="mt-2 max-w-sm text-xl font-medium leading-snug tracking-[-0.03em] text-white sm:text-2xl">
                Your travel details, brought together with intention.
              </p>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#087E91]">Why TerraMind</p>
          <h2 className="max-w-xl text-balance text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#0B1220] sm:text-4xl lg:text-5xl">
            Less searching. More looking forward.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Travel planning has many moving parts. TerraMind gives each part a dedicated AI agent, then coordinates their work around the trip you want to take.
          </p>
          <ul className="mt-8 space-y-4">
            {reasons.map((reason) => (
              <li key={reason} className="flex gap-3 text-sm leading-6 text-slate-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DDF5F7] text-[11px] font-bold text-[#087E91]" aria-hidden="true">✓</span>
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
