"use client";
import React, { useState, useEffect, useRef } from "react";
import { useUser } from "@/lib/user-context";

interface Message {
  id: number;
  role: string;
  content: string;
  createdAt: string;
}

export default function TherapistPage() {
  const { userId, loading } = useUser();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [fetched, setFetched] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!userId || fetched) return;
    const fetchMessages = async () => {
      try {
        const res = await fetch(`/api/chat?userId=${userId}`);
        const data = await res.json();
        if (data.messages) setMessages(data.messages);
      } catch (err) {
        console.error("Fetch messages error:", err);
      } finally {
        setFetched(true);
      }
    };
    fetchMessages();
  }, [userId, fetched]);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!userId || !input.trim() || sending) return;
    const userMsg = input.trim();
    setInput("");
    setSending(true);

    const tempUserMsg: Message = {
      id: Date.now(),
      role: "user",
      content: userMsg,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempUserMsg]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, message: userMsg }),
      });
      const data = await res.json();
      const aiMsg: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: data.response,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error("Send message error:", err);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <span className="text-4xl block mb-4 float">💬</span>
          <p style={{ color: "var(--text-secondary)" }}>Loading...</p>
        </div>
      </div>
    );
  }

  const quickPrompts = [
    "I miss my ex so much",
    "I feel angry and betrayed",
    "I can't stop checking their social media",
    "Will I ever feel better?",
    "I feel lonely tonight",
    "How do I move on?",
  ];

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div
        className="px-6 py-4 border-b flex items-center gap-3"
        style={{ borderColor: "var(--border-color)", background: "var(--bg-secondary)" }}
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-rose-500 to-violet-600 flex items-center justify-center">
          <span className="text-lg">💬</span>
        </div>
        <div>
          <h1 className="font-bold" style={{ color: "var(--text-primary)" }}>
            AI Therapist
          </h1>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Specialized in breakup recovery & self-growth • +5 XP per message
          </p>
        </div>
      </div>

      {/* Messages */}
      <div ref={chatRef} className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-12">
            <span className="text-5xl block mb-4">💛</span>
            <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
              Hi, I&apos;m here for you
            </h2>
            <p className="text-sm mb-8 max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>
              I&apos;m an AI therapist specialized in breakup recovery. Share what&apos;s on your mind, and I&apos;ll help you work through it.
            </p>
            <div className="flex flex-wrap justify-center gap-2 max-w-lg mx-auto">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => {
                    setInput(prompt);
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-medium glass-card hover:scale-105 transition-all"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] md:max-w-[70%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-gradient-to-r from-rose-500 to-violet-600 text-white rounded-br-md"
                  : "glass-card rounded-bl-md"
              }`}
              style={msg.role !== "user" ? { color: "var(--text-primary)" } : undefined}
            >
              {msg.content.split("\n").map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < msg.content.split("\n").length - 1 && <br />}
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}

        {sending && (
          <div className="flex justify-start">
            <div className="glass-card px-4 py-3 rounded-2xl rounded-bl-md">
              <span className="animate-pulse" style={{ color: "var(--text-secondary)" }}>
                Thinking...
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div
        className="px-4 py-4 border-t"
        style={{ borderColor: "var(--border-color)", background: "var(--bg-secondary)" }}
      >
        <div className="max-w-3xl mx-auto flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Share what's on your mind..."
            rows={1}
            className="flex-1 px-4 py-3 rounded-xl border outline-none resize-none transition-all focus:ring-2 focus:ring-violet-500/30"
            style={{
              background: "var(--bg-primary)",
              borderColor: "var(--border-color)",
              color: "var(--text-primary)",
            }}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || sending}
            className="px-4 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-rose-500 to-violet-600 hover:from-rose-600 hover:to-violet-700 transition-all disabled:opacity-50"
          >
            Send
          </button>
        </div>
        <p className="text-center text-xs mt-2" style={{ color: "var(--text-secondary)" }}>
          ⚠️ This is not a substitute for professional therapy.
        </p>
      </div>
    </div>
  );
}
