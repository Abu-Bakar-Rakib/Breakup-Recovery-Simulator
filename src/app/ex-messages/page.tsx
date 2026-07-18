"use client";
import React, { useState } from "react";

interface ExMessages {
  oneMonth: string;
  threeMonths: string;
  oneYear: string;
}

const personalityOptions = [
  { id: "narcissistic", label: "Narcissistic / Self-centered", emoji: "🪞" },
  { id: "avoidant", label: "Avoidant / Emotionally distant", emoji: "🧊" },
  { id: "anxious", label: "Anxious / Clingy", emoji: "😰" },
  { id: "normal", label: "Normal / Balanced", emoji: "😐" },
];

export default function ExMessagesPage() {
  const [personality, setPersonality] = useState("");
  const [reason, setReason] = useState("");
  const [messages, setMessages] = useState<ExMessages | null>(null);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  const isFormValid = personality !== "" && reason.trim().length > 0;

  const generate = async () => {
    if (!isFormValid || generating) return;

    setError("");
    setGenerating(true);
    setMessages(null);

    try {
      const res = await fetch("/api/ex-messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exPersonality: personality, breakupReason: reason.trim() }),
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      const data = await res.json();

      if (data.error) {
        throw new Error(data.error);
      }

      if (!data.messages) {
        throw new Error("No messages returned");
      }

      setMessages(data.messages);
    } catch (err) {
      console.error("Generate error:", err);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && isFormValid && !generating) {
      generate();
    }
  };

  return (
    <div className="min-h-screen px-4 py-12 md:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-5xl block mb-4">📱</span>
          <h1 className="text-3xl font-bold gradient-text mb-2">Ex Message Simulator</h1>
          <p style={{ color: "var(--text-secondary)" }}>
            Predict what your ex might text you over time. For entertainment only!
          </p>
        </div>

        <div className="glass-card p-6 mb-6">
          <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
            Tell us about your ex
          </h3>

          {/* Step 1: Personality */}
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
              Their personality type <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {personalityOptions.map((opt) => {
                const isSelected = personality === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPersonality(opt.id)}
                    className={`p-3 rounded-xl text-sm text-left transition-all cursor-pointer border ${
                      isSelected
                        ? "ring-2 ring-violet-500 border-violet-500 bg-violet-500/10 shadow-md"
                        : "border-transparent hover:border-violet-300 hover:bg-violet-500/5"
                    }`}
                    style={{
                      background: isSelected ? undefined : "var(--bg-primary)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <span className="text-lg mr-2">{opt.emoji}</span>
                    {opt.label}
                    {isSelected && <span className="ml-2 text-violet-500 font-bold">✓</span>}
                  </button>
                );
              })}
            </div>
            {!personality && (
              <p className="text-xs mt-1.5" style={{ color: "var(--text-secondary)" }}>
                Select one personality type above
              </p>
            )}
          </div>

          {/* Step 2: Reason */}
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
              Main reason for breakup <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., trust issues, grew apart, long distance, cheating"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full px-4 py-3 rounded-xl border outline-none transition-all focus:ring-2 focus:ring-violet-500/30"
              style={{
                background: "var(--bg-primary)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)",
              }}
            />
            {personality && !reason.trim() && (
              <p className="text-xs mt-1.5" style={{ color: "var(--text-secondary)" }}>
                Type the main reason for the breakup
              </p>
            )}
          </div>

          {/* Error display */}
          {error && (
            <div
              className="mb-4 p-3 rounded-xl text-sm border border-rose-300"
              style={{ background: "rgba(244, 63, 94, 0.08)", color: "#f43f5e" }}
            >
              ⚠️ {error}
            </div>
          )}

          {/* Generate Button */}
          <button
            type="button"
            onClick={generate}
            disabled={!isFormValid || generating}
            className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all ${
              isFormValid && !generating
                ? "bg-gradient-to-r from-rose-500 to-violet-600 hover:from-rose-600 hover:to-violet-700 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                : "bg-gray-400 cursor-not-allowed opacity-60"
            }`}
          >
            {generating ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generating Messages...
              </span>
            ) : (
              "Generate Messages 📱"
            )}
          </button>

          {/* Helpful hint when button is disabled */}
          {!isFormValid && !generating && (
            <p className="text-xs text-center mt-2" style={{ color: "var(--text-secondary)" }}>
              {!personality && !reason.trim()
                ? "Select a personality type and enter a breakup reason to continue"
                : !personality
                ? "↑ Please select a personality type first"
                : "↑ Please enter the breakup reason"}
            </p>
          )}
        </div>

        {/* Results */}
        {messages && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-center mb-2" style={{ color: "var(--text-primary)" }}>
              💬 Predicted Messages From Your Ex
            </h3>

            {[
              { label: "1 Month Later", text: messages.oneMonth, emoji: "📅", color: "#f43f5e" },
              { label: "3 Months Later", text: messages.threeMonths, emoji: "📆", color: "#8b5cf6" },
              { label: "1 Year Later", text: messages.oneYear, emoji: "🗓️", color: "#10b981" },
            ].map((msg, i) => (
              <div key={i} className="glass-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">{msg.emoji}</span>
                  <h4 className="font-semibold text-sm" style={{ color: msg.color }}>
                    {msg.label}
                  </h4>
                </div>

                {/* Message bubble style */}
                <div className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm"
                    style={{ background: `${msg.color}20`, color: msg.color }}
                  >
                    👤
                  </div>
                  <div
                    className="flex-1 p-4 rounded-2xl rounded-tl-md text-sm leading-relaxed"
                    style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
                  >
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}

            <div
              className="p-4 rounded-xl text-center text-xs"
              style={{ background: "rgba(245, 158, 11, 0.1)", color: "#f59e0b" }}
            >
              ⚠️ <strong>Disclaimer:</strong> This is for entertainment purposes only. These are AI-generated
              predictions and do not reflect actual messages your ex will send.
            </div>

            {/* Try Again */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => {
                  setMessages(null);
                  setPersonality("");
                  setReason("");
                }}
                className="text-sm font-medium text-violet-500 hover:underline cursor-pointer"
              >
                ← Try with different settings
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
