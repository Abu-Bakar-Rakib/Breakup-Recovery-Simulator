"use client";
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

interface UserContextType {
  userId: string | null;
  loading: boolean;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const UserContext = createContext<UserContextType>({
  userId: null,
  loading: true,
  darkMode: false,
  toggleDarkMode: () => {},
});

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedDark = localStorage.getItem("brs-dark-mode");
    if (savedDark === "true") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("brs-dark-mode", String(next));
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const init = async () => {
      try {
        const savedId = localStorage.getItem("brs-user-id");
        const res = await fetch("/api/user", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: savedId }),
        });
        const data = await res.json();
        if (data.userId) {
          localStorage.setItem("brs-user-id", data.userId);
          setUserId(data.userId);
        }
      } catch (err) {
        console.error("Init error:", err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  return (
    <UserContext.Provider value={{ userId, loading, darkMode, toggleDarkMode }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
