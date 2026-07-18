"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useUser } from "@/lib/user-context";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

interface ProgressData {
  progress: {
    xp: number;
    level: number;
    recoveryScore: number;
    daysSinceBreakup: number;
    hasAnalysis: boolean;
  };
  healingLevel: {
    level: number;
    name: string;
    nextLevelXp: number;
    progress: number;
  };
  recentMoods: { mood: string; createdAt: string }[];
  journalCount: number;
  latestAnalysis: {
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
  } | null;
}

const moodEmojis: Record<string, string> = {
  happy: "😊",
  sad: "😢",
  angry: "😤",
  lonely: "😔",
  hopeful: "🌟",
};

const moodValues: Record<string, number> = {
  happy: 90,
  hopeful: 75,
  lonely: 40,
  sad: 25,
  angry: 20,
};

const levelEmojis = ["💔", "🩹", "🌱", "🌻", "⭐"];

export default function DashboardPage() {
  const { userId, loading } = useUser();
  const [data, setData] = useState<ProgressData | null>(null);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!userId) return;
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/progress?userId=${userId}`);
        const result = await res.json();
        if (!result.error) setData(result);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setFetching(false);
      }
    };
    fetchData();
  }, [userId]);

  if (loading || fetching) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <span className="text-4xl block mb-4 float">📊</span>
          <p style={{ color: "var(--text-secondary)" }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-md">
          <span className="text-5xl block mb-4">💔</span>
          <h2 className="text-2xl font-bold mb-2 gradient-text">Welcome to Your Recovery Dashboard</h2>
          <p className="mb-6" style={{ color: "var(--text-secondary)" }}>
            Start by analyzing your breakup story to unlock your personalized dashboard.
          </p>
          <Link
            href="/analyze"
            className="inline-block px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-rose-500 to-violet-600"
          >
            Analyze Your Story →
          </Link>
        </div>
      </div>
    );
  }

  const { progress, healingLevel, recentMoods, journalCount, latestAnalysis } = data;

  const moodChartData = recentMoods.map((m) => ({
    day: new Date(m.createdAt).toLocaleDateString("en", { weekday: "short" }),
    value: moodValues[m.mood] || 50,
    mood: m.mood,
  }));

  const radarData = latestAnalysis
    ? [
        { subject: "Stability", value: latestAnalysis.recoveryScore.emotionalStability },
        { subject: "Acceptance", value: latestAnalysis.recoveryScore.acceptance },
        { subject: "Healing", value: latestAnalysis.recoveryScore.healingProgress },
        { subject: "Recovery", value: latestAnalysis.recoveryReadiness },
        { subject: "Independence", value: 100 - latestAnalysis.emotionalDependency },
      ]
    : [];

  return (
    <div className="min-h-screen px-4 py-12 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text">Recovery Dashboard</h1>
          <p style={{ color: "var(--text-secondary)" }}>Track your healing journey</p>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-5 text-center">
            <span className="text-3xl block mb-2">
              {levelEmojis[healingLevel.level - 1] || "💔"}
            </span>
            <p className="text-xs mb-1" style={{ color: "var(--text-secondary)" }}>
              Healing Level
            </p>
            <p className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
              {healingLevel.name}
            </p>
            <div className="mt-2 h-1.5 rounded-full" style={{ background: "var(--border-color)" }}>
              <div
                className="h-full rounded-full bg-gradient-to-r from-rose-500 to-violet-600 transition-all"
                style={{ width: `${healingLevel.progress}%` }}
              />
            </div>
            <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
              {progress.xp} / {healingLevel.nextLevelXp} XP
            </p>
          </div>

          <div className="glass-card p-5 text-center">
            <span className="text-3xl block mb-2">
              {progress.recoveryScore > 70 ? "🌟" : progress.recoveryScore > 40 ? "🌱" : "💔"}
            </span>
            <p className="text-xs mb-1" style={{ color: "var(--text-secondary)" }}>
              Recovery Score
            </p>
            <p className="text-2xl font-bold gradient-text">{progress.recoveryScore}%</p>
          </div>

          <div className="glass-card p-5 text-center">
            <span className="text-3xl block mb-2">
              {recentMoods.length > 0 ? moodEmojis[recentMoods[recentMoods.length - 1].mood] || "😐" : "😐"}
            </span>
            <p className="text-xs mb-1" style={{ color: "var(--text-secondary)" }}>
              Current Mood
            </p>
            <p className="text-lg font-bold capitalize" style={{ color: "var(--text-primary)" }}>
              {recentMoods.length > 0 ? recentMoods[recentMoods.length - 1].mood : "Not tracked"}
            </p>
          </div>

          <div className="glass-card p-5 text-center">
            <span className="text-3xl block mb-2">📝</span>
            <p className="text-xs mb-1" style={{ color: "var(--text-secondary)" }}>
              Journal Entries
            </p>
            <p className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
              {journalCount}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Mood Trend */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
              📈 Mood Trend
            </h3>
            {moodChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={moodChartData}>
                  <defs>
                    <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" tick={{ fill: "var(--text-secondary)", fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "var(--text-secondary)", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "0.75rem",
                      color: "var(--text-primary)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#8b5cf6"
                    fill="url(#moodGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-48 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    No moods tracked yet
                  </p>
                  <Link href="/mood" className="text-sm text-violet-500 hover:underline mt-1 inline-block">
                    Start tracking →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Recovery Radar */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
              🎯 Recovery Radar
            </h3>
            {radarData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="var(--border-color)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "var(--text-secondary)", fontSize: 10 }}
                  />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-48 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    No analysis yet
                  </p>
                  <Link href="/analyze" className="text-sm text-violet-500 hover:underline mt-1 inline-block">
                    Analyze your story →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
            ⚡ Quick Actions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { href: "/mood", icon: "😊", label: "Log Mood", xp: "+10 XP" },
              { href: "/journal", icon: "📝", label: "Write Journal", xp: "+25 XP" },
              { href: "/therapist", icon: "💬", label: "Chat with AI", xp: "+5 XP" },
              { href: "/analyze", icon: "🔍", label: "New Analysis", xp: "+50 XP" },
            ].map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className="glass-card p-4 text-center hover:scale-105 transition-all"
              >
                <span className="text-2xl block mb-2">{action.icon}</span>
                <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                  {action.label}
                </p>
                <p className="text-xs text-violet-500">{action.xp}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Certificate */}
        {progress.recoveryScore >= 90 && (
          <div className="glass-card p-8 mt-8 text-center border-2 border-amber-400/30">
            <span className="text-5xl block mb-4">🏆</span>
            <h3 className="text-xl font-bold gradient-text mb-2">
              Congratulations!
            </h3>
            <p className="text-lg font-semibold mb-1" style={{ color: "var(--text-primary)" }}>
              Officially Survived the Breakup
            </p>
            <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
              Recovery Score: {progress.recoveryScore}% • Level: {healingLevel.name}
            </p>
            <div className="inline-block px-6 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-white font-semibold">
              🏆 Breakup Recovery Certificate
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
