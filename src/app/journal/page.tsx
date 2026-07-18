"use client";
import React, { useState, useEffect } from "react";
import { useUser } from "@/lib/user-context";

interface JournalEntry {
  id: number;
  title: string;
  content: string;
  aiSummary: string | null;
  createdAt: string;
}

const journalPrompts = [
  "What are 3 things you learned about yourself from this relationship?",
  "Write a letter to your ex that you'll never send. Say everything.",
  "Describe your ideal day 6 months from now.",
  "What boundaries will you set in your next relationship?",
  "List 5 things you're grateful for that have nothing to do with romance.",
  "What does self-love look like for you today?",
  "Describe the version of yourself you want to become.",
  "What would you tell your past self before this relationship started?",
];

export default function JournalPage() {
  const { userId, loading } = useUser();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [latestSummary, setLatestSummary] = useState("");
  const [showCompose, setShowCompose] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);

  useEffect(() => {
    if (!userId) return;
    fetch(`/api/journal?userId=${userId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.entries) setEntries(data.entries);
      })
      .catch(console.error);
  }, [userId]);

  const saveEntry = async () => {
    if (!userId || !title.trim() || !content.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/journal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, title: title.trim(), content: content.trim() }),
      });
      const data = await res.json();
      const newEntry: JournalEntry = {
        id: Date.now(),
        title: title.trim(),
        content: content.trim(),
        aiSummary: data.aiSummary || null,
        createdAt: new Date().toISOString(),
      };
      setEntries((prev) => [newEntry, ...prev]);
      setLatestSummary(data.aiSummary || "");
      setTitle("");
      setContent("");
      setShowCompose(false);
    } catch (err) {
      console.error("Save journal error:", err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="text-4xl float">📝</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-12 md:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-5xl block mb-4">📝</span>
          <h1 className="text-3xl font-bold gradient-text mb-2">Journal Vault</h1>
          <p style={{ color: "var(--text-secondary)" }}>
            Your private space to process emotions. AI tracks your emotional journey. +25 XP per entry!
          </p>
        </div>

        {/* AI Summary */}
        {latestSummary && (
          <div className="glass-card p-5 mb-6 border-l-4 border-violet-500">
            <div className="flex items-start gap-2">
              <span className="text-lg">🤖</span>
              <div>
                <p className="text-xs font-semibold text-violet-500 mb-1">AI Emotional Insight</p>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {latestSummary}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Compose toggle */}
        {!showCompose && !selectedEntry && (
          <button
            onClick={() => setShowCompose(true)}
            className="w-full glass-card p-5 mb-6 text-left hover:scale-[1.01] transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">✍️</span>
              <div>
                <p className="font-semibold" style={{ color: "var(--text-primary)" }}>
                  Write a new entry
                </p>
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  Express your thoughts and feelings freely
                </p>
              </div>
              <span className="ml-auto text-violet-500 group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </button>
        )}

        {/* Compose Form */}
        {showCompose && (
          <div className="glass-card p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                ✍️ New Entry
              </h3>
              <button
                onClick={() => setShowCompose(false)}
                className="text-sm" style={{ color: "var(--text-secondary)" }}
              >
                ✕ Cancel
              </button>
            </div>

            {/* Prompts */}
            <div className="mb-4">
              <p className="text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                Need inspiration? Try a prompt:
              </p>
              <div className="flex flex-wrap gap-2">
                {journalPrompts.slice(0, 4).map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setTitle("Reflection");
                      setContent(prompt + "\n\n");
                    }}
                    className="text-xs px-3 py-1.5 rounded-full glass-card hover:scale-105 transition-all"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {prompt.slice(0, 40)}...
                  </button>
                ))}
              </div>
            </div>

            <input
              type="text"
              placeholder="Entry title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border outline-none mb-3"
              style={{
                background: "var(--bg-primary)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)",
              }}
            />
            <textarea
              placeholder="Write your thoughts here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={8}
              className="w-full px-4 py-3 rounded-xl border outline-none resize-none mb-4"
              style={{
                background: "var(--bg-primary)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)",
              }}
            />
            <button
              onClick={saveEntry}
              disabled={!title.trim() || !content.trim() || saving}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-rose-500 to-violet-600 disabled:opacity-50 transition-all"
            >
              {saving ? "Saving..." : "Save Entry 💾"}
            </button>
          </div>
        )}

        {/* Selected Entry View */}
        {selectedEntry && (
          <div className="glass-card p-6 mb-6">
            <button
              onClick={() => setSelectedEntry(null)}
              className="text-sm mb-4 flex items-center gap-1"
              style={{ color: "var(--text-secondary)" }}
            >
              ← Back to entries
            </button>
            <h3 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
              {selectedEntry.title}
            </h3>
            <p className="text-xs mb-4" style={{ color: "var(--text-secondary)" }}>
              {new Date(selectedEntry.createdAt).toLocaleDateString("en", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
            <div className="whitespace-pre-wrap text-sm leading-relaxed" style={{ color: "var(--text-primary)" }}>
              {selectedEntry.content}
            </div>
            {selectedEntry.aiSummary && (
              <div className="mt-4 p-4 rounded-xl" style={{ background: "var(--bg-primary)" }}>
                <p className="text-xs font-semibold text-violet-500 mb-1">🤖 AI Insight</p>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {selectedEntry.aiSummary}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Entries List */}
        {!selectedEntry && (
          <div className="space-y-3">
            <h3 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
              📚 Your Entries ({entries.length})
            </h3>
            {entries.length === 0 ? (
              <div className="glass-card p-8 text-center">
                <span className="text-4xl block mb-4">📖</span>
                <p style={{ color: "var(--text-secondary)" }}>
                  Your journal is empty. Start writing to begin your healing journey.
                </p>
              </div>
            ) : (
              entries.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => setSelectedEntry(entry)}
                  className="w-full glass-card p-4 text-left hover:scale-[1.01] transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>
                        {entry.title}
                      </h4>
                      <p className="text-xs mt-1 line-clamp-2" style={{ color: "var(--text-secondary)" }}>
                        {entry.content.slice(0, 150)}...
                      </p>
                    </div>
                    <span className="text-xs flex-shrink-0 ml-4" style={{ color: "var(--text-secondary)" }}>
                      {new Date(entry.createdAt).toLocaleDateString("en", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
