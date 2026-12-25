
"use client";

import Image from "next/image";

type Chat = {
  id: string;
  title: string;
};

type Props = {
  chats: Chat[];
  activeChatId: string | null;
  collapsed: boolean;
  mobileOpen: boolean;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
  onToggle: () => void;
  onCloseMobile: () => void;
};

export default function ChatSidebar({
  chats,
  activeChatId,
  collapsed,
  mobileOpen,
  onNewChat,
  onSelectChat,
  onToggle,
  onCloseMobile,
}: Props) {
  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close sidebar"
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white/[0.07] bg-[#101713] transition-all duration-300 md:relative md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } ${collapsed ? "md:w-[76px]" : "w-[270px]"}`}
      >
        <div className="flex h-[76px] items-center justify-between px-5">
          <div className="flex items-center gap-3 overflow-hidden">
            <Image
              src="/logo.png"
              alt="TerraMind"
              width={38}
              height={38}
              className="h-9 w-9 shrink-0 object-contain"
              priority
            />
            {!collapsed && (
              <span className="whitespace-nowrap text-[19px] font-bold tracking-tight text-white">
                Terra<span className="text-[#54C99A]">Mind</span>
              </span>
            )}
          </div>

          <button
            onClick={onToggle}
            aria-label="Toggle sidebar"
            className="hidden rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white md:block"
          >
            ☰
          </button>

          <button
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-gray-400 hover:bg-white/10 md:hidden"
          >
            ✕
          </button>
        </div>

        <div className="px-3 pt-3">
          <button
            onClick={onNewChat}
            className="flex w-full items-center gap-3 rounded-xl border border-[#397b5e]/40 bg-[#1b3025] px-4 py-3 text-sm font-semibold text-[#9de5bf] transition hover:border-[#54C99A]/60 hover:bg-[#243c2e]"
          >
            <span className="text-xl">＋</span>
            {!collapsed && "New chat"}
          </button>
        </div>

        <div className="mt-8 flex-1 overflow-y-auto px-3">
          {!collapsed && (
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.19em] text-gray-500">
              Workspace
            </p>
          )}

          <button className="mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-300 transition hover:bg-white/[0.06]">
            <span className="text-lg">⌕</span>
            {!collapsed && "Search conversations"}
          </button>

          <button className="mb-6 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-300 transition hover:bg-white/[0.06]">
            <span className="text-lg">✈</span>
            {!collapsed && "My trips"}
          </button>

          {!collapsed && (
            <div className="mb-3 flex items-center justify-between px-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.19em] text-gray-500">
                Recent chats
              </p>
              <span className="text-[10px] text-gray-600">
                {chats.length}
              </span>
            </div>
          )}

          <div className="space-y-1">
            {chats.length === 0 && !collapsed && (
              <p className="px-3 py-4 text-xs leading-5 text-gray-600">
                Your conversations will appear here.
              </p>
            )}

            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => onSelectChat(chat.id)}
                title={chat.title}
                className={`flex w-full items-center gap-3 overflow-hidden rounded-xl px-3 py-3 text-left text-xs transition ${
                  activeChatId === chat.id
                    ? "bg-white/[0.09] text-white"
                    : "text-gray-400 hover:bg-white/[0.05] hover:text-gray-200"
                }`}
              >
                <span className="shrink-0 text-base">◷</span>
                {!collapsed && (
                  <span className="truncate">{chat.title}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-white/[0.07] p-3">
          <button className="flex w-full items-center gap-3 rounded-xl p-3 text-sm text-gray-400 transition hover:bg-white/[0.06] hover:text-white">
            <span className="text-lg">⚙</span>
            {!collapsed && "Settings"}
          </button>

          <div className="mt-2 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#265c43] text-xs font-bold text-[#b5f1ce]">
              TM
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white">
                  TerraMind Explorer
                </p>
                <p className="mt-1 text-[10px] text-gray-500">
                  Personal workspace
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
