"use client";
import React from "react";
import Link from "next/link";

const features = [
  {
    icon: "🔍",
    title: "Story Analyzer",
    desc: "AI analyzes your breakup story for emotional patterns, toxicity, and recovery readiness.",
    href: "/analyze",
  },
  {
    icon: "📊",
    title: "Recovery Dashboard",
    desc: "Track your healing score, emotional progress, and level up through your recovery journey.",
    href: "/dashboard",
  },
  {
    icon: "💬",
    title: "AI Therapist",
    desc: "Chat with an empathetic AI specialized in breakup recovery and self-growth.",
    href: "/therapist",
  },
  {
    icon: "😊",
    title: "Mood Tracker",
    desc: "Log your daily emotions and visualize your healing trend over time.",
    href: "/mood",
  },
  {
    icon: "📝",
    title: "Journal Vault",
    desc: "Private journaling with AI-powered emotional insights and progress summaries.",
    href: "/journal",
  },
  {
    icon: "📱",
    title: "Ex Message Simulator",
    desc: "Predict what your ex might text you at 1 month, 3 months, and 1 year.",
    href: "/ex-messages",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-20 md:py-32">
        <div className="absolute inset-0 gradient-bg" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-rose-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-400/10 rounded-full blur-3xl" />
        
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 float">
            <span className="text-7xl md:text-8xl">💔</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Breakup Recovery</span>
            <br />
            <span style={{ color: "var(--text-primary)" }}>Simulator</span>
          </h1>
          <p
            className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            AI-powered emotional recovery platform. Analyze your breakup, track your healing,
            chat with an AI therapist, and transform heartbreak into growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/analyze"
              className="px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-rose-500 to-violet-600 hover:from-rose-600 hover:to-violet-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
            >
              Start Your Recovery →
            </Link>
            <Link
              href="/dashboard"
              className="px-8 py-4 rounded-2xl font-semibold transition-all hover:scale-105 transform glass-card"
              style={{ color: "var(--text-primary)" }}
            >
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4 gradient-text">
          Your Recovery Toolkit
        </h2>
        <p className="text-center mb-12" style={{ color: "var(--text-secondary)" }}>
          Everything you need to heal, grow, and thrive after a breakup.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="glass-card p-6 hover:scale-105 transform transition-all duration-300 group"
            >
              <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform">
                {f.icon}
              </span>
              <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {f.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Healing Levels */}
      <section className="px-6 py-20 gradient-bg">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 gradient-text">Healing Levels</h2>
          <p className="mb-12" style={{ color: "var(--text-secondary)" }}>
            Level up through your recovery journey. Earn XP by journaling, tracking moods, and completing tasks.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { level: 1, name: "Heartbroken", emoji: "💔", color: "from-rose-500 to-rose-600" },
              { level: 2, name: "Surviving", emoji: "🩹", color: "from-amber-500 to-orange-500" },
              { level: 3, name: "Recovering", emoji: "🌱", color: "from-emerald-500 to-teal-500" },
              { level: 4, name: "Growing", emoji: "🌻", color: "from-sky-500 to-blue-500" },
              { level: 5, name: "Thriving", emoji: "⭐", color: "from-violet-500 to-purple-600" },
            ].map((l) => (
              <div
                key={l.level}
                className="glass-card p-4 w-36 text-center"
              >
                <span className="text-3xl block mb-2">{l.emoji}</span>
                <div className="text-xs font-medium mb-1" style={{ color: "var(--text-secondary)" }}>
                  Level {l.level}
                </div>
                <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                  {l.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-5xl block mb-6">🌟</span>
          <h2 className="text-3xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
            Ready to Start Healing?
          </h2>
          <p className="mb-8" style={{ color: "var(--text-secondary)" }}>
            No sign-up required. Your data stays on this device. Begin your recovery journey anonymously.
          </p>
          <Link
            href="/analyze"
            className="inline-block px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-rose-500 to-violet-600 hover:from-rose-600 hover:to-violet-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
          >
            Share Your Story →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="px-6 py-8 text-center text-sm border-t"
        style={{ color: "var(--text-secondary)", borderColor: "var(--border-color)" }}
      >
        <p>💔 Breakup Recovery Simulator — Healing through understanding</p>
        <p className="mt-1 text-xs">
          This is not a substitute for professional therapy. If you&apos;re struggling, please reach out to a mental health professional.
        </p>
      </footer>
    </div>
  );
}
