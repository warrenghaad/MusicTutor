import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const instruments = pgTable("instruments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(), // "guitar", "piano", "banjo"
  displayName: text("display_name").notNull(),
  icon: text("icon").notNull(),
});

export const lessonPaths = pgTable("lesson_paths", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  instrumentId: varchar("instrument_id").references(() => instruments.id).notNull(),
  name: text("name").notNull(),
  description: text("description"),
  difficulty: text("difficulty").notNull(), // "beginner", "intermediate", "advanced"
  order: integer("order").notNull(),
});

export const lessons = pgTable("lessons", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  pathId: varchar("path_id").references(() => lessonPaths.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  content: jsonb("content").notNull(), // Lesson content structure
  duration: integer("duration").notNull(), // in minutes
  order: integer("order").notNull(),
  prerequisites: text("prerequisites").array(),
});

export const chords = pgTable("chords", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  root: text("root").notNull(),
  quality: text("quality").notNull(), // "major", "minor", "dominant7", etc.
  notes: text("notes").array().notNull(),
  fingerings: jsonb("fingerings").notNull(), // Instrument-specific fingerings
});

export const scales = pgTable("scales", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  root: text("root").notNull(),
  intervals: text("intervals").array().notNull(),
  notes: text("notes").array().notNull(),
  patterns: jsonb("patterns").notNull(), // Instrument-specific patterns
});

export const songs = pgTable("songs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  artist: text("artist"),
  key: text("key").notNull(),
  tempo: integer("tempo"),
  chordProgression: text("chord_progression").array().notNull(),
  arrangements: jsonb("arrangements").notNull(), // Instrument-specific arrangements
  genre: text("genre"), // "pop", "jazz", "classical", "folk"
  difficulty: text("difficulty").notNull(), // "beginner", "intermediate", "advanced"
  originalKey: text("original_key").notNull(),
  tags: text("tags").array(), // ["ballad", "swing", "latin", etc.]
});

export const improvExercises = pgTable("improv_exercises", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  instrumentId: varchar("instrument_id").references(() => instruments.id).notNull(),
  chordProgression: text("chord_progression").array().notNull(),
  scaleOptions: text("scale_options").array().notNull(),
  key: text("key").notNull(),
  tempo: integer("tempo").default(120),
  difficulty: text("difficulty").notNull(),
  concepts: text("concepts").array(), // ["modes", "arpeggios", "chromaticism"]
  backingTrack: text("backing_track"), // URL or file reference
});

export const jazzStandards = pgTable("jazz_standards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  composer: text("composer"),
  form: text("form").notNull(), // "AABA", "ABAC", "Blues", etc.
  chordProgression: jsonb("chord_progression").notNull(), // Full form with chord symbols
  commonKeys: text("common_keys").array().notNull(),
  difficulty: text("difficulty").notNull(),
  style: text("style"), // "swing", "ballad", "latin", "bebop"
  recommendedApproaches: jsonb("recommended_approaches"), // Different ways to approach the tune
});

export const classicalPieces = pgTable("classical_pieces", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  composer: text("composer").notNull(),
  period: text("period").notNull(), // "baroque", "classical", "romantic", "modern"
  difficulty: text("difficulty").notNull(),
  key: text("key").notNull(),
  timeSignature: text("time_signature").notNull(),
  techniques: text("techniques").array(), // ["counterpoint", "arpeggios", "scales"]
  practiceNotes: text("practice_notes"),
  sheetMusic: text("sheet_music"), // URL or file reference
});

export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  lessonId: varchar("lesson_id").references(() => lessons.id).notNull(),
  completed: boolean("completed").default(false),
  timeSpent: integer("time_spent").default(0), // in minutes
  lastAccessed: timestamp("last_accessed").defaultNow(),
  score: integer("score"), // 0-100
});

export const practiceSettings = pgTable("practice_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  metronomeEnabled: boolean("metronome_enabled").default(false),
  bpm: integer("bpm").default(120),
  clickSound: text("click_sound").default("default"),
  practiceGoal: integer("practice_goal").default(30), // daily goal in minutes
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertLessonSchema = createInsertSchema(lessons).omit({
  id: true,
});

export const insertChordSchema = createInsertSchema(chords).omit({
  id: true,
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
});

export const insertPracticeSettingsSchema = createInsertSchema(practiceSettings).omit({
  id: true,
});

export const insertSongSchema = createInsertSchema(songs).omit({
  id: true,
});

export const insertImprovExerciseSchema = createInsertSchema(improvExercises).omit({
  id: true,
});

export const insertJazzStandardSchema = createInsertSchema(jazzStandards).omit({
  id: true,
});

export const insertClassicalPieceSchema = createInsertSchema(classicalPieces).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Instrument = typeof instruments.$inferSelect;
export type LessonPath = typeof lessonPaths.$inferSelect;
export type Lesson = typeof lessons.$inferSelect;
export type Chord = typeof chords.$inferSelect;
export type Scale = typeof scales.$inferSelect;
export type Song = typeof songs.$inferSelect;
export type UserProgress = typeof userProgress.$inferSelect;
export type PracticeSettings = typeof practiceSettings.$inferSelect;
export type InsertLesson = z.infer<typeof insertLessonSchema>;
export type InsertChord = z.infer<typeof insertChordSchema>;
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type InsertPracticeSettings = z.infer<typeof insertPracticeSettingsSchema>;
export type ImprovExercise = typeof improvExercises.$inferSelect;
export type JazzStandard = typeof jazzStandards.$inferSelect;
export type ClassicalPiece = typeof classicalPieces.$inferSelect;
export type InsertSong = z.infer<typeof insertSongSchema>;
export type InsertImprovExercise = z.infer<typeof insertImprovExerciseSchema>;
export type InsertJazzStandard = z.infer<typeof insertJazzStandardSchema>;
export type InsertClassicalPiece = z.infer<typeof insertClassicalPieceSchema>;

// Emotional chord progressions for therapeutic music
export const emotionalProgressions = createTable("emotional_progressions", {
  id: text("id").primaryKey(),
  chords: text("chords").array().notNull(),
  key: text("key").notNull(),
  emotionalCharacter: text("emotional_character").notNull(),
  therapeuticUse: text("therapeutic_use").notNull(),
  famousExample: text("famous_example"),
  romanNumerals: text("roman_numerals"),
  category: text("category", { enum: ["mysterious", "dramatic", "nostalgic", "triumphant", "sorrowful", "hopeful", "dark", "uplifting"] }).notNull(),
  guitarVoicings: text("guitar_voicings").array(),
  pianoVoicings: text("piano_voicings").array(),
  banjoAdaptation: text("banjo_adaptation")
});

export const insertEmotionalProgressionSchema = createInsertSchema(emotionalProgressions).omit({
  id: true,
});

export type EmotionalProgression = typeof emotionalProgressions.$inferSelect;
export type InsertEmotionalProgression = z.infer<typeof insertEmotionalProgressionSchema>;
