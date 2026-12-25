
"use client";

const suggestions = [
  {
    icon: "🌍",
    title: "Explore destinations",
    description: "Discover beautiful places around the world.",
    prompt: "Suggest beautiful destinations for my next vacation.",
  },
  {
    icon: "✈️",
    title: "Plan a trip",
    description: "Create a personalized travel itinerary.",
    prompt: "Help me plan a 5-day trip to Japan.",
  },
  {
    icon: "🏨",
    title: "Find accommodation",
    description: "Explore hotels and places to stay.",
    prompt: "Help me find the best accommodation for my trip.",
  },
  {
    icon: "💰",
    title: "Travel on a budget",
    description: "Plan an amazing journey within your budget.",
    prompt: "Plan an affordable international trip within ₹50,000.",
  },
];

type Props = {
  onSuggestion: (prompt: string) => void;
};

export default function WelcomeScreen({ onSuggestion }: Props) {
  return (
    <div className="mx-auto flex w-full max-w-[820px] flex-1 flex-col items-center justify-center px-5 py-12">
      <div className="mb-7 flex h-[68px] w-[68px] items-center justify-center rounded-[23px] border border-[#54C99A]/20 bg-gradient-to-br from-[#244b36] to-[#15281e] shadow-[0_0_45px_rgba(84,201,154,0.10)]">
        <span className="text-3xl">✦</span>
      </div>

      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#54C99A]">
        Your intelligent travel companion
      </p>

      <h1 className="text-center text-3xl font-semibold tracking-tight text-white sm:text-[42px]">
        Where would you like
        <br />
        <span className="bg-gradient-to-r from-[#9de5bf] to-[#62c6df] bg-clip-text text-transparent">
          to explore next?
        </span>
      </h1>

      <p className="mt-5 max-w-[440px] text-center text-sm leading-7 text-gray-400">
        Tell TerraMind what you have in mind. I'll help you discover
        destinations, explore flights, and design journeys worth remembering.
      </p>

      <div className="mt-12 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
        {suggestions.map((item) => (
          <button
            key={item.title}
            onClick={() => onSuggestion(item.prompt)}
            className="group rounded-2xl border border-white/[0.08] bg-[#151d19] p-5 text-left transition duration-200 hover:-translate-y-1 hover:border-[#54C99A]/40 hover:bg-[#1a2921]"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#244b36]/60 text-xl transition group-hover:bg-[#315e44]">
              {item.icon}
            </div>

            <h3 className="text-sm font-semibold text-gray-100">
              {item.title}
            </h3>

            <p className="mt-2 text-xs leading-5 text-gray-500">
              {item.description}
            </p>

            <div className="mt-4 text-xs text-[#69c99d] opacity-0 transition group-hover:opacity-100">
              Try this prompt →
            </div>
          </button>
        ))}
      </div>

      <p className="mt-10 text-[10px] tracking-wide text-gray-600">
        POWERED BY TERRAMIND MULTI-AGENT INTELLIGENCE
      </p>
    </div>
  );
}
