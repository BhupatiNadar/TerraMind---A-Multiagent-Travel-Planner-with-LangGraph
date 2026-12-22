const steps = [
  {
    number: "01",
    title: "Share your trip",
    description: "Tell TerraMind where you want to go, when you’re traveling, and what matters to you.",
  },
  {
    number: "02",
    title: "Agents explore",
    description: "Flight and hotel agents independently explore options based on your trip details.",
  },
  {
    number: "03",
    title: "Plans come together",
    description: "The planning agent brings the research together and organizes your travel details.",
  },
  {
    number: "04",
    title: "Get your itinerary",
    description: "Review a personalized, structured itinerary for your journey.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white px-5 py-20 text-[#0B1220] sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#087E91]">A simpler way to plan</p>
            <h2 className="max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl lg:text-5xl">
              From a blank page to a plan that feels like yours.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-600">
            A clear flow from your first idea to a coordinated travel itinerary, with AI agents supporting each step.
          </p>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.number} className="relative rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:min-h-[235px] sm:p-7">
              <div className="mb-9 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E4F7FA] text-xs font-bold text-[#087E91]">{step.number}</span>
                {index < steps.length - 1 && <span className="hidden text-lg text-[#9CB0BF] lg:block" aria-hidden="true">→</span>}
              </div>
              <h3 className="text-lg font-semibold tracking-[-0.025em]">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
