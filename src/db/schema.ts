import { pgTable, text, integer, timestamp, jsonb, serial, varchar, boolean } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const breakupStories = pgTable("breakup_stories", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  relationshipDuration: varchar("relationship_duration", { length: 100 }).notNull(),
  initiator: varchar("initiator", { length: 50 }).notNull(),
  timeSinceBreakup: varchar("time_since_breakup", { length: 100 }).notNull(),
  story: text("story").notNull(),
  analysis: jsonb("analysis"),
  recoveryPlan: jsonb("recovery_plan"),
  redFlags: jsonb("red_flags"),
  timeline: jsonb("timeline"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const moodEntries = pgTable("mood_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  mood: varchar("mood", { length: 50 }).notNull(),
  note: text("note"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const journalEntries = pgTable("journal_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  aiSummary: text("ai_summary"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  role: varchar("role", { length: 20 }).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userProgress = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id).unique(),
  xp: integer("xp").default(0).notNull(),
  level: integer("level").default(1).notNull(),
  recoveryScore: integer("recovery_score").default(0).notNull(),
  daysSinceBreakup: integer("days_since_breakup").default(0).notNull(),
  hasAnalysis: boolean("has_analysis").default(false).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
