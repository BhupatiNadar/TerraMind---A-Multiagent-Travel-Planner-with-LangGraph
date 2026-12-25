
"use client";

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex w-full gap-3 sm:gap-4 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#54C99A]/20 bg-[#1b3025] text-[#80d9ac]">
          ✦
        </div>
      )}

      <div
        className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3.5 text-sm leading-7 sm:max-w-[75%] ${
          isUser
            ? "rounded-br-md bg-[#285b42] text-white"
            : "rounded-bl-md border border-white/[0.07] bg-[#171f1a] text-gray-200"
        }`}
      >
        {message.content}
      </div>

      {isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#315b43] text-xs font-bold text-white">
          You
        </div>
      )}
    </div>
  );
}
