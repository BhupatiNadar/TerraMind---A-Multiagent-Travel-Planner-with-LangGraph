import Image from "next/image";

export default function LoginVisual() {
  return (
    <div className="relative h-full min-h-screen overflow-hidden bg-[#173C32]">

      {/* Background Image */}
      <Image
        src="/LandingImage.png"
        alt="Beautiful travel destination"
        fill
        priority
        className="object-cover"
        sizes="50vw"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#102A23]/95 via-[#102A23]/25 to-[#102A23]/10" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-12 xl:p-16">

        <div className="flex justify-end">
          <span className="rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-medium text-white backdrop-blur-md">
            Powered by AI
          </span>
        </div>

        <div className="max-w-xl text-white">

          <div className="mb-6 h-1 w-16 rounded-full bg-[#D9A64F]" />

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#E5BB77]">
            Discover. Plan. Explore.
          </p>

          <h2 className="text-5xl font-bold leading-tight xl:text-6xl">
            The world is waiting.
            <span className="mt-2 block text-[#E5BB77]">
              Let&apos;s explore it.
            </span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-white/75">
            Let intelligent AI agents take care of your travel
            planning while you focus on making unforgettable memories.
          </p>

          {/* Agent Highlights */}
          <div className="mt-10 flex flex-wrap gap-3">

            {["Flight Agent", "Hotel Agent", "Planning Agent"].map(
              (agent) => (
                <span
                  key={agent}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-md"
                >
                  {agent}
                </span>
              )
            )}

          </div>

        </div>

        <div className="flex items-center justify-between border-t border-white/20 pt-6 text-xs text-white/60">
          <span>Travel smarter with TerraMind</span>
          <span>Explore without limits ✦</span>
        </div>

      </div>
    </div>
  );
}