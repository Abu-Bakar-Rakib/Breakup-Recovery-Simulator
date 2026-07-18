"use client";
import React, { useState } from "react";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";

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

function ScoreCircle({ score, label, size = 120 }: { score: number; label: string; size?: number }) {
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score > 70 ? "#10b981" : score > 40 ? "#f59e0b" : "#f43f5e";

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border-color)"
          strokeWidth="8"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center" style={{ width: size, height: size }}>
        <span className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          {score}%
        </span>
      </div>
      <span className="text-xs mt-2 font-medium" style={{ color: "var(--text-secondary)" }}>
        {label}
      </span>
    </div>
  );
}

function ProgressBar({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span style={{ color: "var(--text-primary)" }}>{label}</span>
        <span className="font-semibold" style={{ color }}>{value}%</span>
      </div>
      <div className="h-2 rounded-full" style={{ background: "var(--border-color)" }}>
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
    </div>
  );
}

export function AnalysisResults({ data, onBack }: { data: AnalysisData; onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<"overview" | "flags" | "plan" | "timeline" | "future">("overview");
  const { analysis, redFlags, recoveryPlan, timeline, futureSelf } = data;

  const radarData = [
    { subject: "Anger", value: analysis.angerLevel },
    { subject: "Sadness", value: analysis.sadnessLevel },
    { subject: "Attachment", value: analysis.attachmentLevel },
    { subject: "Recovery", value: analysis.recoveryReadiness },
    { subject: "Toxicity", value: analysis.toxicityScore },
    { subject: "Dependency", value: analysis.emotionalDependency },
  ];

  const barData = [
    { name: "Anger", value: analysis.angerLevel, color: "#f43f5e" },
    { name: "Sadness", value: analysis.sadnessLevel, color: "#3b82f6" },
    { name: "Attachment", value: analysis.attachmentLevel, color: "#8b5cf6" },
    { name: "Recovery", value: analysis.recoveryReadiness, color: "#10b981" },
    { name: "Toxicity", value: analysis.toxicityScore, color: "#f59e0b" },
    { name: "Dependency", value: analysis.emotionalDependency, color: "#ec4899" },
  ];

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: "📊" },
    { id: "flags" as const, label: "Red Flags", icon: "🚩" },
    { id: "plan" as const, label: "Recovery Plan", icon: "📋" },
    { id: "timeline" as const, label: "Timeline", icon: "📅" },
    { id: "future" as const, label: "Future Self", icon: "🔮" },
  ];

  return (
    <div className="min-h-screen px-4 py-12 md:px-8">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 text-sm font-medium flex items-center gap-1 hover:underline"
          style={{ color: "var(--text-secondary)" }}
        >
          ← Back to Story Input
        </button>

        {/* Header */}
        <div className="glass-card p-6 mb-6 text-center">
          <span className="text-4xl block mb-2">
            {analysis.recoveryScore.overall > 70 ? "🌟" : analysis.recoveryScore.overall > 40 ? "🌱" : "💔"}
          </span>
          <h2 className="text-2xl font-bold gradient-text mb-1">Analysis Complete</h2>
          <p className="text-lg font-medium" style={{ color: "var(--text-primary)" }}>
            Emotional State: <span className="text-violet-500">{analysis.emotionalState}</span>
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-rose-500 to-violet-600 text-white"
                  : "glass-card"
              }`}
              style={activeTab !== tab.id ? { color: "var(--text-secondary)" } : undefined}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Recovery Score */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-primary)" }}>
                Recovery Health Score
              </h3>
              <div className="flex flex-wrap justify-center gap-8 mb-8">
                {[
                  { score: analysis.recoveryScore.emotionalStability, label: "Emotional Stability" },
                  { score: analysis.recoveryScore.acceptance, label: "Acceptance" },
                  { score: analysis.recoveryScore.healingProgress, label: "Healing Progress" },
                  { score: analysis.recoveryScore.overall, label: "Overall Score" },
                ].map((item) => (
                  <div key={item.label} className="relative">
                    <ScoreCircle score={item.score} label={item.label} />
                  </div>
                ))}
              </div>
              <div className="space-y-3 max-w-lg mx-auto">
                <ProgressBar
                  value={analysis.recoveryScore.emotionalStability}
                  label="Emotional Stability"
                  color="#10b981"
                />
                <ProgressBar value={analysis.recoveryScore.acceptance} label="Acceptance" color="#3b82f6" />
                <ProgressBar
                  value={analysis.recoveryScore.healingProgress}
                  label="Healing Progress"
                  color="#8b5cf6"
                />
              </div>
            </div>

            {/* Emotional Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                  Emotional Radar
                </h3>
                <ResponsiveContainer width="100%" height={280}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="var(--border-color)" />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{ fill: "var(--text-secondary)", fontSize: 12 }}
                    />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                    <Radar
                      dataKey="value"
                      stroke="#8b5cf6"
                      fill="#8b5cf6"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                  Emotional Levels
                </h3>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={barData} layout="vertical">
                    <XAxis type="number" domain={[0, 100]} tick={{ fill: "var(--text-secondary)", fontSize: 11 }} />
                    <YAxis type="category" dataKey="name" width={80} tick={{ fill: "var(--text-secondary)", fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        background: "var(--bg-card)",
                        border: "1px solid var(--border-color)",
                        borderRadius: "0.75rem",
                        color: "var(--text-primary)",
                      }}
                    />
                    <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                      {barData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Red Flags Tab */}
        {activeTab === "flags" && (
          <div className="space-y-6">
            {redFlags.redFlags.length > 0 && (
              <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                  🚩 Red Flags ({redFlags.redFlags.length})
                </h3>
                <div className="space-y-3">
                  {redFlags.redFlags.map((flag, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl border-l-4"
                      style={{ borderColor: "#f43f5e", background: "rgba(244, 63, 94, 0.05)" }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm" style={{ color: "#f43f5e" }}>
                          {flag.category}
                        </span>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full"
                          style={{
                            background: flag.severity === "High" ? "rgba(244,63,94,0.2)" : "rgba(244,63,94,0.1)",
                            color: "#f43f5e",
                          }}
                        >
                          {flag.severity}
                        </span>
                      </div>
                      <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                        {flag.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {redFlags.yellowFlags.length > 0 && (
              <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                  ⚠️ Yellow Flags ({redFlags.yellowFlags.length})
                </h3>
                <div className="space-y-3">
                  {redFlags.yellowFlags.map((flag, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl border-l-4"
                      style={{ borderColor: "#f59e0b", background: "rgba(245, 158, 11, 0.05)" }}
                    >
                      <span className="font-semibold text-sm block mb-1" style={{ color: "#f59e0b" }}>
                        {flag.category}
                      </span>
                      <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                        {flag.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="glass-card p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                💚 Green Flags ({redFlags.greenFlags.length})
              </h3>
              <div className="space-y-3">
                {redFlags.greenFlags.map((flag, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl border-l-4"
                    style={{ borderColor: "#10b981", background: "rgba(16, 185, 129, 0.05)" }}
                  >
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      {flag}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Recovery Plan Tab */}
        {activeTab === "plan" && (
          <div className="space-y-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                📋 Week 1: Immediate Healing
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2 text-violet-500">Daily Activities</h4>
                  <ul className="space-y-2">
                    {recoveryPlan.week1.activities.map((a, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                        <span className="text-emerald-500 mt-0.5">✓</span> {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2 text-violet-500">Journaling Prompts</h4>
                  <ul className="space-y-2">
                    {recoveryPlan.week1.journalingPrompts.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                        <span className="text-blue-500 mt-0.5">📝</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2 text-violet-500">Social Tasks</h4>
                  <ul className="space-y-2">
                    {recoveryPlan.week1.socialTasks.map((t, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                        <span className="text-pink-500 mt-0.5">👥</span> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                🌱 Week 2: Building Habits
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2 text-violet-500">New Habits</h4>
                  <ul className="space-y-2">
                    {recoveryPlan.week2.newHabits.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                        <span className="text-emerald-500 mt-0.5">🌿</span> {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2 text-violet-500">Self-Improvement</h4>
                  <ul className="space-y-2">
                    {recoveryPlan.week2.selfImprovement.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                        <span className="text-violet-500 mt-0.5">💪</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                🏆 Month 1: Long-Term Growth
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2 text-violet-500">Long-Term Goals</h4>
                  <ul className="space-y-2">
                    {recoveryPlan.month1.longTermGoals.map((g, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                        <span className="text-amber-500 mt-0.5">🎯</span> {g}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2 text-violet-500">Confidence Exercises</h4>
                  <ul className="space-y-2">
                    {recoveryPlan.month1.confidenceExercises.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                        <span className="text-rose-500 mt-0.5">❤️</span> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Timeline Tab */}
        {activeTab === "timeline" && (
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-primary)" }}>
              📅 Your Emotional Timeline
            </h3>
            <div className="relative">
              {/* Vertical line */}
              <div
                className="absolute left-6 top-0 bottom-0 w-0.5"
                style={{ background: "var(--border-color)" }}
              />

              {/* Past */}
              <div className="mb-8">
                <h4 className="text-sm font-semibold mb-4 ml-14 text-rose-500">Past</h4>
                {timeline.past.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center flex-shrink-0 z-10 relative">
                      <span className="text-lg">😢</span>
                    </div>
                    <div className="pt-2">
                      <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                        {item.event}
                      </p>
                      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                        {item.emotion}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Present */}
              <div className="mb-8">
                <h4 className="text-sm font-semibold mb-4 ml-14 text-violet-500">Present</h4>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0 z-10 relative pulse-glow">
                    <span className="text-lg">📍</span>
                  </div>
                  <div className="pt-2">
                    <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                      {timeline.present.stage}
                    </p>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                      {timeline.present.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Future */}
              <div>
                <h4 className="text-sm font-semibold mb-4 ml-14 text-emerald-500">Future</h4>
                {timeline.future.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0 z-10 relative">
                      <span className="text-lg">🌟</span>
                    </div>
                    <div className="pt-2">
                      <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                        {item.milestone}
                      </p>
                      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                        {item.timeframe}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Future Self Tab */}
        {activeTab === "future" && (
          <div className="space-y-6">
            <div className="glass-card p-6 text-center">
              <span className="text-5xl block mb-4">🔮</span>
              <h3 className="text-lg font-bold mb-4 gradient-text">
                You, 6 Months From Now
              </h3>
              <div className="max-w-2xl mx-auto text-left">
                {futureSelf.prediction.split("\n\n").map((p, i) => (
                  <p key={i} className="text-sm mb-3 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                💌 A Letter From Your Future Self
              </h3>
              <div
                className="p-6 rounded-xl"
                style={{ background: "var(--bg-primary)" }}
              >
                {futureSelf.letter.split("\n\n").map((p, i) => (
                  <p key={i} className="text-sm mb-3 leading-relaxed italic" style={{ color: "var(--text-secondary)" }}>
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Certificate preview */}
            {analysis.recoveryScore.overall >= 90 && (
              <div className="glass-card p-8 text-center border-2 border-amber-400/30">
                <span className="text-5xl block mb-4">🏆</span>
                <h3 className="text-xl font-bold gradient-text mb-2">
                  Breakup Recovery Certificate
                </h3>
                <p className="text-lg font-semibold mb-1" style={{ color: "var(--text-primary)" }}>
                  Officially Survived the Breakup
                </p>
                <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
                  Recovery Score: {analysis.recoveryScore.overall}%
                </p>
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  Issued by: Breakup Recovery Simulator
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
