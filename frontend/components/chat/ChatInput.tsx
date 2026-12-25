
"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";

type Props = {
  onSend: (message: string) => void;
  disabled?: boolean;
};

export default function ChatInput({ onSend, disabled = false }: Props) {
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmed = message.trim();

    if (!trimmed || disabled) return;

    onSend(trimmed);
    setMessage("");
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <div className="w-full px-4 pb-5 pt-3 sm:px-7">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-[820px]"
      >
        <div className="rounded-[24px] border border-white/[0.12] bg-[#19221c] p-3 shadow-[0_10px_40px_rgba(0,0,0,0.18)] transition focus-within:border-[#54C99A]/50">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            rows={2}
            placeholder="Message TerraMind..."
            className="max-h-36 min-h-[48px] w-full resize-none bg-transparent px-2 py-2 text-sm leading-6 text-white outline-none placeholder:text-gray-500 disabled:opacity-50"
          />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Attachments (coming soon)"
                title="Attachments coming soon"
                disabled
                className="flex h-9 w-9 items-center justify-center rounded-full text-xl text-gray-500 transition hover:bg-white/10"
              >
                +
              </button>

              <span className="hidden text-[10px] text-gray-600 sm:block">
                Plan smarter. Travel further.
              </span>
            </div>

            <button
              type="submit"
              disabled={!message.trim() || disabled}
              aria-label="Send message"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#54C99A] text-lg font-bold text-[#10251a] transition hover:bg-[#80dfb3] disabled:cursor-not-allowed disabled:bg-[#34443a] disabled:text-gray-500"
            >
              {disabled ? "…" : "↑"}
            </button>
          </div>
        </div>
      </form>

      <p className="mt-3 text-center text-[10px] text-gray-600">
        TerraMind can make mistakes. Verify important travel information.
      </p>
    </div>
  );
}
