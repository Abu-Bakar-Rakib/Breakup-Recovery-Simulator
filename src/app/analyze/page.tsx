"use client";
import React, { useState } from "react";
import { useUser } from "@/lib/user-context";
import { AnalysisResults } from "@/components/analysis-results";

interface AnalysisData {
  analysis: {
    emotionalState: string;
    angerLevel: number;
    sadnessLevel: number;
    attachmentLevel: number;
    recoveryReadiness: number;
    toxicityScore: number;
    emotionalDependency: number;
    recoveryScore: {
      emotionalStability: number;
      acceptance: number;
      healingProgress: number;
      overall: number;
    };
  };
  redFlags: {
    redFlags: { category: string; description: string; severity: string }[];
    yellowFlags: { category: string; description: string }[];
    greenFlags: string[];
  };
  recoveryPlan: {
    week1: { activities: string[]; journalingPrompts: string[]; socialTasks: string[] };
    week2: { newHabits: string[]; selfImprovement: string[] };
    month1: { longTermGoals: string[]; confidenceExercises: string[] };
  };
  timeline: {
    past: { event: string; emotion: string }[];
    present: { stage: string; description: string };
    future: { milestone: string; timeframe: string }[];
  };
  futureSelf: {
    prediction: string;
    letter: string;
  };
}

export default function AnalyzePage() {
  const { userId, loading } = useUser();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    relationshipDuration: "",
    initiator: "",
    timeSinceBreakup: "",
    story: "",
  });
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisData | null>(null);

  const handleSubmit = async () => {
    if (!userId) return;
    setAnalyzing(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...formData }),
      });
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error("Analysis failed:", err);
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <span className="text-4xl block mb-4 float">💔</span>
          <p style={{ color: "var(--text-secondary)" }}>Loading...</p>
        </div>
      </div>
    );
  }

  if (results) {
    return <AnalysisResults data={results} onBack={() => setResults(null)} />;
  }

  return (
    <div className="min-h-screen px-4 py-12 md:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-5xl block mb-4">🔍</span>
          <h1 className="text-3xl font-bold gradient-text mb-2">Breakup Story Analyzer</h1>
          <p style={{ color: "var(--text-secondary)" }}>
            Share your story and let AI analyze your emotional state, detect patterns, and create a recovery plan.
          </p>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-2 mb-8 max-w-md mx-auto">
          {[1, 2, 3, 4].map((s) => (
            <React.Fragment key={s}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  step >= s
                    ? "bg-gradient-to-r from-rose-500 to-violet-600 text-white"
                    : "glass-card"
                }`}
                style={step < s ? { color: "var(--text-secondary)" } : undefined}
              >
                {s}
              </div>
              {s < 4 && (
                <div className="flex-1 h-1 rounded-full" style={{ background: "var(--border-color)" }}>
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-rose-500 to-violet-600 transition-all duration-500"
                    style={{ width: step > s ? "100%" : "0%" }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="glass-card p-6 md:p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                  How long was the relationship?
                </label>
                <input
                  type="text"
                  placeholder="e.g., 2 years, 6 months"
                  value={formData.relationshipDuration}
                  onChange={(e) => setFormData({ ...formData, relationshipDuration: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border outline-none transition-all focus:ring-2 focus:ring-violet-500/30"
                  style={{
                    background: "var(--bg-primary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
              <button
                onClick={() => formData.relationshipDuration && setStep(2)}
                disabled={!formData.relationshipDuration}
                className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-rose-500 to-violet-600 hover:from-rose-600 hover:to-violet-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3" style={{ color: "var(--text-primary)" }}>
                  Who initiated the breakup?
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {["I did", "They did", "Mutual"].map((option) => (
                    <button
                      key={option}
                      onClick={() => setFormData({ ...formData, initiator: option })}
                      className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                        formData.initiator === option
                          ? "bg-gradient-to-r from-rose-500 to-violet-600 text-white"
                          : "glass-card hover:scale-105"
                      }`}
                      style={formData.initiator !== option ? { color: "var(--text-primary)" } : undefined}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 rounded-xl font-semibold transition-all glass-card"
                  style={{ color: "var(--text-primary)" }}
                >
                  ← Back
                </button>
                <button
                  onClick={() => formData.initiator && setStep(3)}
                  disabled={!formData.initiator}
                  className="flex-1 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-rose-500 to-violet-600 hover:from-rose-600 hover:to-violet-700 transition-all disabled:opacity-50"
                >
                  Next →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                  How long ago was the breakup?
                </label>
                <input
                  type="text"
                  placeholder="e.g., 2 weeks, 3 months"
                  value={formData.timeSinceBreakup}
                  onChange={(e) => setFormData({ ...formData, timeSinceBreakup: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border outline-none transition-all focus:ring-2 focus:ring-violet-500/30"
                  style={{
                    background: "var(--bg-primary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 py-3 rounded-xl font-semibold transition-all glass-card"
                  style={{ color: "var(--text-primary)" }}
                >
                  ← Back
                </button>
                <button
                  onClick={() => formData.timeSinceBreakup && setStep(4)}
                  disabled={!formData.timeSinceBreakup}
                  className="flex-1 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-rose-500 to-violet-600 hover:from-rose-600 hover:to-violet-700 transition-all disabled:opacity-50"
                >
                  Next →
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                  Tell us your breakup story
                </label>
                <p className="text-xs mb-3" style={{ color: "var(--text-secondary)" }}>
                  Share as much or as little as you&apos;re comfortable with. The more detail, the better the analysis.
                </p>
                <textarea
                  placeholder="What happened? How did it end? How are you feeling now?"
                  value={formData.story}
                  onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                  rows={8}
                  className="w-full px-4 py-3 rounded-xl border outline-none transition-all focus:ring-2 focus:ring-violet-500/30 resize-none"
                  style={{
                    background: "var(--bg-primary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
                <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
                  {formData.story.split(/\s+/).filter(Boolean).length} words
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 py-3 rounded-xl font-semibold transition-all glass-card"
                  style={{ color: "var(--text-primary)" }}
                >
                  ← Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!formData.story || formData.story.trim().length < 20 || analyzing}
                  className="flex-1 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-rose-500 to-violet-600 hover:from-rose-600 hover:to-violet-700 transition-all disabled:opacity-50"
                >
                  {analyzing ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="animate-spin">⏳</span> Analyzing...
                    </span>
                  ) : (
                    "Analyze My Story 🔍"
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-xs mt-6" style={{ color: "var(--text-secondary)" }}>
          🔒 Your story is private and anonymous. No personal data is shared.
        </p>
      </div>
    </div>
  );
}
