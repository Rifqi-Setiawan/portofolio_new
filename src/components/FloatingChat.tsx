"use client";

import React, { useState } from "react";
import { BotMessageSquare, X, Send } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

function FloatingChatComponent() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Array<{ sender: "user" | "bot"; text: string }>>([
    {
      sender: "bot",
      text: `Hi there! I am the automated assistant for ${PERSONAL_INFO.name}. How can I help you today?`,
    },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userText = message;
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setMessage("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Thank you for reaching out! You can also connect directly via the Contact page or email.",
        },
      ]);
    }, 600);
  };

  return (
    <div className="fixed z-[9999] bottom-24 right-6 md:bottom-6 flex items-center justify-center">
      {/* Chat Window Popup */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 sm:w-96 rounded-3xl bg-card border border-border shadow-2xl p-4 flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between border-b border-border pb-3 px-2">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[var(--highlight)] animate-pulse" />
              <span className="font-display font-medium text-sm text-foreground">
                Live Assistant
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages list */}
          <div className="h-60 overflow-y-auto space-y-3 p-2 text-xs sm:text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] px-3.5 py-2 rounded-2xl ${
                    m.sender === "user"
                      ? "bg-[var(--highlight)] text-black font-medium"
                      : "bg-secondary text-foreground"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input field */}
          <form onSubmit={handleSend} className="flex items-center gap-2 pt-2 border-t border-border">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask anything..."
              className="flex-1 bg-secondary px-3 py-2 rounded-full text-xs text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-[var(--highlight)]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2 rounded-full bg-[var(--highlight)] text-black hover:scale-105 active:scale-95 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* FAB Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open assistant chat"
        className="h-14 w-14 rounded-full shadow-2xl transition-all duration-300 ease-out bg-[var(--highlight)] text-black hover:scale-110 active:scale-95 flex items-center justify-center border-2 border-background/20"
      >
        {isOpen ? <X className="w-6 h-6" /> : <BotMessageSquare className="w-7 h-7" />}
      </button>
    </div>
  );
}

export const FloatingChat = React.memo(FloatingChatComponent);
