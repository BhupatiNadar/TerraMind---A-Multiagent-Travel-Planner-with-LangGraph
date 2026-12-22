import type { ReactNode } from "react";
import { features, type FeatureIconName } from "./data";

function FeatureIcon({ name }: { name: FeatureIconName }) {
  const paths: Record<FeatureIconName, ReactNode> = {
    flight: <><path d="m3 12 18-7-7 18-2-8-9-3Z" /><path d="m12 15 5-5" /></>,
    stay: <><path d="M3 19v-8m0 4h18v4M3 11h6a3 3 0 0 1 3 3v1" /><path d="M12 15v-4h6a3 3 0 0 1 3 3v1M6 7h.01M10 7h.01" /></>,
    agents: <><circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="18" r="2.5" /><circle cx="19" cy="18" r="2.5" /><path d="m10.8 7.2-4.6 8.6m7-8.6 4.6 8.6M7.5 18h9" /></>,
    itinerary: <><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M8 3v4m8-4v4M4 10h16m-11 4h2m-2 3h6" /></>,
    budget: <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M3 10h18m-6 5h2M7 6V4h10v2" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export default function Features() {
  return (
    <section id="features" className="bg-[#F4F7FB] px-5 py-20 text-[#0B1220] sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-5 md:mb-14 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#087E91]">The details, handled together</p>
            <h2 className="max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl lg:text-5xl">
              Travel planning that sees the whole picture.
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-slate-600 md:justify-self-end">
            From the first flight search to a day-by-day itinerary, TerraMind connects the moving parts of your trip in one thoughtful planning experience.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="group relative min-h-[250px] overflow-hidden rounded-2xl border border-[#DDE5EF] bg-white p-6 shadow-[0_8px_28px_rgba(11,18,32,0.035)] transition duration-300 hover:-translate-y-1.5 hover:border-cyan-300 hover:shadow-[0_20px_45px_rgba(11,18,32,0.09)]"
            >
              <div className="mb-9 flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F7FA] text-[#087E91] transition group-hover:bg-[#D8F3F7]">
                  <FeatureIcon name={feature.icon} />
                </span>
                <span className="pt-1 text-[9px] font-bold tracking-[0.14em] text-slate-400">{feature.label}</span>
              </div>
              <h3 className="text-[17px] font-semibold tracking-[-0.025em]">{feature.title}</h3>
              <p className="mt-3 text-[13px] leading-6 text-slate-600">{feature.description}</p>
              <div className="absolute bottom-0 left-6 right-6 h-px origin-left scale-x-0 bg-cyan-500 transition-transform duration-300 group-hover:scale-x-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}