
"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ChatSidebar from "./ChatSidebar";
import ChatHeader from "./ChatHeader";
import WelcomeScreen from "./WelcomeScreen";
import ChatInput from "./ChatInput";
import MessageBubble, { type Message } from "./MessageBubble";

type Chat = {
  id: string;
  title: string;
};

type Conversation = {
  id: string;
  messages: Message[];
};

export default function ChatWindow() {
  const router = useRouter();
  const params = useParams<{ chatId?: string }>();
  const activeChatId = params?.chatId ?? null;

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [chats, setChats] = useState<Chat[]>([]);
  const [conversations, setConversations] = useState<
    Record<string, Conversation>
  >({});
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const activeConversation = activeChatId
    ? conversations[activeChatId]
    : undefined;

  const messages = activeConversation?.messages ?? [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function createNewChat() {
    setMobileOpen(false);
    router.push("/chat");
  }

  function selectChat(id: string) {
    setMobileOpen(false);
    router.push(`/chat/${id}`);
  }

  function sendMessage(content: string) {
    const chatId = activeChatId || crypto.randomUUID();

    const isNew = !activeChatId;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
    };

    const title = content.length > 36
      ? content.slice(0, 36) + "..."
      : content;

    setConversations((previous) => {
      const existing = previous[chatId];

      return {
        ...previous,
        [chatId]: {
          id: chatId,
          messages: [...(existing?.messages ?? []), userMessage],
        },
      };
    });

    if (isNew) {
      setChats((previous) => [
        { id: chatId, title },
        ...previous,
      ]);
      router.push(`/chat/${chatId}`);
    } else {
      setChats((previous) =>
        previous.map((chat) =>
          chat.id === chatId ? { ...chat, title } : chat
        )
      );
    }

    setLoading(true);

    window.setTimeout(() => {
      const reply: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "I'd love to help you plan that journey! 🌍\n\n" +
          "I'm currently running in UI preview mode. Once we connect the FastAPI and LangGraph backend, I'll be able to coordinate travel research and create personalized itineraries for you.\n\n" +
          "For now, your chat interface is working with local preview responses.",
      };

      setConversations((previous) => ({
        ...previous,
        [chatId]: {
          id: chatId,
          messages: [
            ...(previous[chatId]?.messages ?? []),
            reply,
          ],
        },
      }));

      setLoading(false);
    }, 1100);
  }

  return (
    <main className="flex h-dvh overflow-hidden bg-[#0c120e] text-white">
      <ChatSidebar
        chats={chats}
        activeChatId={activeChatId}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onNewChat={createNewChat}
        onSelectChat={selectChat}
        onToggle={() => setCollapsed((value) => !value)}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <section className="flex min-w-0 flex-1 flex-col">
        <ChatHeader onMenuClick={() => setMobileOpen(true)} />

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          {messages.length === 0 ? (
            <WelcomeScreen onSuggestion={sendMessage} />
          ) : (
            <div className="mx-auto flex w-full max-w-[900px] flex-1 flex-col gap-7 px-4 py-8 sm:px-8 sm:py-10">
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}

              {loading && (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1b3025] text-[#80d9ac]">
                    ✦
                  </div>

                  <div className="flex gap-1.5 rounded-xl border border-white/[0.07] bg-[#171f1a] px-5 py-4">
                    {[0, 1, 2].map((item) => (
                      <span
                        key={item}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#54C99A]"
                        style={{ animationDelay: `${item * 150}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          )}
        </div>

        <ChatInput onSend={sendMessage} disabled={loading} />
      </section>
    </main>
  );
}
