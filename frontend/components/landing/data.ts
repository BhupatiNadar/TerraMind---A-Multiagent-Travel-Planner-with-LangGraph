export type FeatureIconName = "flight" | "stay" | "agents" | "itinerary" | "budget";

export const features = [
  {
    icon: "flight",
    number: "01",
    title: "Smart flight discovery",
    description:
      "Explore flight options shaped around your destination, dates, and travel preferences.",
    label: "FLIGHTS",
  },
  {
    icon: "stay",
    number: "02",
    title: "Thoughtful stays",
    description:
      "Find accommodation ideas that fit the kind of trip you want to take.",
    label: "STAYS",
  },
  {
    icon: "agents",
    number: "03",
    title: "Multi-agent coordination",
    description:
      "Specialized agents handle different parts of planning, then bring their work together.",
    label: "INTELLIGENCE",
  },
  {
    icon: "itinerary",
    number: "04",
    title: "A personal itinerary",
    description:
      "Turn your trip details into a structured plan with destinations and daily activities.",
    label: "ITINERARY",
  },
  {
    icon: "budget",
    number: "05",
    title: "Budget-aware choices",
    description:
      "Keep your budget and priorities in view as flight and stay options are considered.",
    label: "YOUR PRIORITIES",
  },
] satisfies {
  icon: FeatureIconName;
  number: string;
  title: string;
  description: string;
  label: string;
}[];