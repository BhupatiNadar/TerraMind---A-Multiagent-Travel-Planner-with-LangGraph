
"use client";

type Props = {
  onMenuClick: () => void;
};

export default function ChatHeader({ onMenuClick }: Props) {
  return (
    <header className="flex h-[68px] shrink-0 items-center justify-between border-b border-white/[0.06] px-4 sm:px-7">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
        >
          ☰
        </button>

        <div>
          <p className="text-sm font-semibold text-white">
            AI Travel Assistant
          </p>
          <p className="mt-0.5 text-[10px] text-gray-500">
            Your journey starts here
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-[#397b5e]/30 bg-[#1b3025]/50 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#54C99A] shadow-[0_0_8px_#54C99A]" />
        <span className="text-[10px] font-medium text-[#9de5bf]">
          AI Ready
        </span>
      </div>
    </header>
  );
}
