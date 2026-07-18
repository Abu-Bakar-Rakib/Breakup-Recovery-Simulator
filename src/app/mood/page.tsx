"use client";
import React, { useState, useEffect } from "react";
import { useUser } from "@/lib/user-context";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";

interface MoodEntry {
  id: number;
  mood: string;
  note: string | null;
  createdAt: string;
}

const moods = [
  { id: "happy", emoji: "😊", label: "Happy", color: "#10b981", value: 90 },
  { id: "hopeful", emoji: "🌟", label: "Hopeful", color: "#8b5cf6", value: 75 },
  { id: "lonely", emoji: "😔", label: "Lonely", color: "#f59e0b", value: 40 },
  { id: "sad", emoji: "😢", label: "Sad", color: "#3b82f6", value: 25 },
  { id: "angry", emoji: "😤", label: "Angry", color: "#f43f5e", value: 20 },
];

const moodValueMap: Record<string, number> = Object.fromEntries(moods.map((m) => [m.id, m.value]));
const moodColorMap: Record<string, string> = Object.fromEntries(moods.map((m) => [m.id, m.color]));
const moodEmojiMap: Record<string, string> = Object.fromEntries(moods.map((m) => [m.id, m.emoji]));

export default function MoodPage() {
  const { userId, loading } = useUser();
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [selectedMood, setSelectedMood] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!userId) return;
    fetch(`/api/mood?userId=${userId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.entries) setEntries(data.entries);
      })
      .catch(console.error);
  }, [userId]);

  const saveMood = async () => {
    if (!userId || !selectedMood) return;
    setSaving(true);
    try {
      await fetch("/api/mood", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, mood: selectedMood, note }),
      });
      const newEntry: MoodEntry = {
        id: Date.now(),
        mood: selectedMood,
        note,
        createdAt: new Date().toISOString(),
      };
      setEntries((prev) => [newEntry, ...prev]);
      setSelectedMood("");
      setNote("");
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error("Save mood error:", err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="text-4xl float">😊</span>
      </div>
    );
  }

  // Chart data - last 14 entries in chronological order
  const chartData = [...entries]
    .slice(0, 14)
    .reverse()
    .map((e) => ({
      date: new Date(e.createdAt).toLocaleDateString("en", { month: "short", day: "numeric" }),
      value: moodValueMap[e.mood] || 50,
      mood: e.mood,
    }));

  // Mood distribution
  const distribution = moods.map((m) => ({
    name: m.label,
    count: entries.filter((e) => e.mood === m.id).length,
    color: m.color,
  }));

  return (
    <div className="min-h-screen px-4 py-12 md:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-5xl block mb-4">😊</span>
          <h1 className="text-3xl font-bold gradient-text mb-2">Mood Tracker</h1>
          <p style={{ color: "var(--text-secondary)" }}>
            Log your daily emotions and watch your recovery trend unfold. +10 XP per entry!
          </p>
        </div>

        {/* Mood Selector */}
        <div className="glass-card p-6 mb-8">
          <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
            How are you feeling right now?
          </h3>
          <div className="flex flex-wrap gap-3 mb-4">
            {moods.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMood(m.id)}
                className={`flex flex-col items-center gap-1 p-4 rounded-xl transition-all hover:scale-110 ${
                  selectedMood === m.id
                    ? "ring-2 ring-violet-500 scale-110"
                    : ""
                }`}
                style={{
                  background: selectedMood === m.id ? `${m.color}15` : "var(--bg-primary)",
                }}
              >
                <span className="text-3xl">{m.emoji}</span>
                <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                  {m.label}
                </span>
              </button>
            ))}
          </div>
          <textarea
            placeholder="Add a note (optional)..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            className="w-full px-4 py-3 rounded-xl border outline-none resize-none mb-4"
            style={{
              background: "var(--bg-primary)",
              borderColor: "var(--border-color)",
              color: "var(--text-primary)",
            }}
          />
          <div className="flex items-center gap-4">
            <button
              onClick={saveMood}
              disabled={!selectedMood || saving}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-rose-500 to-violet-600 disabled:opacity-50 transition-all"
            >
              {saving ? "Saving..." : "Log Mood 📝"}
            </button>
            {saved && (
              <span className="text-sm text-emerald-500 font-medium">
                ✓ Mood logged! +10 XP
              </span>
            )}
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
              📈 Mood Over Time
            </h3>
            {chartData.length > 1 ? (
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="moodAreaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" tick={{ fill: "var(--text-secondary)", fontSize: 10 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "var(--text-secondary)", fontSize: 10 }} />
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
                    fill="url(#moodAreaGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-52 flex items-center justify-center">
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  Log at least 2 moods to see your trend
                </p>
              </div>
            )}
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
              📊 Mood Distribution
            </h3>
            {entries.length > 0 ? (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={distribution}>
                  <XAxis dataKey="name" tick={{ fill: "var(--text-secondary)", fontSize: 11 }} />
                  <YAxis tick={{ fill: "var(--text-secondary)", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "0.75rem",
                      color: "var(--text-primary)",
                    }}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {distribution.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-52 flex items-center justify-center">
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  No moods logged yet
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Entries */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
            📋 Recent Entries
          </h3>
          {entries.length > 0 ? (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {entries.slice(0, 20).map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center gap-4 p-3 rounded-xl"
                  style={{ background: "var(--bg-primary)" }}
                >
                  <span className="text-2xl">{moodEmojiMap[entry.mood] || "😐"}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-sm font-medium capitalize"
                        style={{ color: moodColorMap[entry.mood] || "var(--text-primary)" }}
                      >
                        {entry.mood}
                      </span>
                      <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                        {new Date(entry.createdAt).toLocaleDateString("en", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    {entry.note && (
                      <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
                        {entry.note}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-center py-8" style={{ color: "var(--text-secondary)" }}>
              No entries yet. Start by logging your first mood above! 👆
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
