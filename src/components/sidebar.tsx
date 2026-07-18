"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@/lib/user-context";

const navItems = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/analyze", label: "Story Analysis", icon: "🔍" },
  { href: "/therapist", label: "AI Therapist", icon: "💬" },
  { href: "/mood", label: "Mood Tracker", icon: "😊" },
  { href: "/journal", label: "Journal Vault", icon: "📝" },
  { href: "/ex-messages", label: "Ex Simulator", icon: "📱" },
];

export function Sidebar() {
  const pathname = usePathname();
  const { darkMode, toggleDarkMode } = useUser();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg glass-card"
        aria-label="Toggle menu"
      >
        <span className="text-xl">{mobileOpen ? "✕" : "☰"}</span>
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 z-40 transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 flex flex-col border-r`}
        style={{
          background: "var(--bg-secondary)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="p-6 border-b" style={{ borderColor: "var(--border-color)" }}>
          <Link href="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
            <span className="text-3xl">💔</span>
            <div>
              <h1 className="font-bold text-lg gradient-text">Recovery</h1>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Breakup Simulator
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-violet-500/10 text-violet-500"
                    : "hover:bg-violet-500/5"
                }`}
                style={!isActive ? { color: "var(--text-secondary)" } : undefined}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t" style={{ borderColor: "var(--border-color)" }}>
          <button
            onClick={toggleDarkMode}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all w-full hover:bg-violet-500/5"
            style={{ color: "var(--text-secondary)" }}
          >
            <span className="text-lg">{darkMode ? "☀️" : "🌙"}</span>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </aside>
    </>
  );
}
