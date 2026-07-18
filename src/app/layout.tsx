import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { UserProvider } from "@/lib/user-context";
import { Sidebar } from "@/components/sidebar";

export const metadata: Metadata = {
  title: "Breakup Recovery Simulator 💔",
  description: "AI-powered emotional recovery platform for breakup healing",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <UserProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 ml-0 md:ml-64 min-h-screen">
              {children}
            </main>
          </div>
        </UserProvider>
      </body>
    </html>
  );
}
