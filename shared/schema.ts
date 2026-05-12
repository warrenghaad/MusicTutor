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

export const dailyAssignments = pgTable("daily_assignments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  date: text("date").notNull(), // YYYY-MM-DD format
  instrumentId: varchar("instrument_id").references(() => instruments.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  lessonId: varchar("lesson_id").references(() => lessons.id),
  exerciseType: text("exercise_type").notNull(), // "lesson", "practice", "review", "challenge"
  estimatedDuration: integer("estimated_duration").notNull(), // in minutes
  difficulty: text("difficulty").notNull(), // "beginner", "intermediate", "advanced"
  concepts: text("concepts").array(), // ["scales", "chords", "rhythm"]
  completed: boolean("completed").default(false),
  timeSpent: integer("time_spent").default(0), // in minutes
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const nasDevices = pgTable("nas_devices", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  name: text("name").notNull(),
  hostname: text("hostname").notNull(),
  port: integer("port").default(445), // SMB default port
  protocol: text("protocol").notNull(), // "smb", "nfs", "ftp"
  username: text("username"),
  password: text("password"), // encrypted
  domain: text("domain"),
  shareName: text("share_name"),
  musicPath: text("music_path"), // path to music folder on NAS
  isActive: boolean("is_active").default(true),
  lastConnected: timestamp("last_connected"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const nasMusicFiles = pgTable("nas_music_files", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  nasDeviceId: varchar("nas_device_id").references(() => nasDevices.id).notNull(),
  filePath: text("file_path").notNull(),
  fileName: text("file_name").notNull(),
  fileSize: integer("file_size"),
  title: text("title"),
  artist: text("artist"),
  album: text("album"),
  genre: text("genre"),
  duration: integer("duration"), // in seconds
  bitrate: integer("bitrate"),
  sampleRate: integer("sample_rate"),
  fileFormat: text("file_format"), // "mp3", "flac", "wav", etc.
  lastModified: timestamp("last_modified"),
  lastScanned: timestamp("last_scanned").defaultNow(),
  isAvailable: boolean("is_available").default(true),
});

export const dailyChallenges = pgTable("daily_challenges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  instrumentId: varchar("instrument_id").references(() => instruments.id).notNull(),
  type: text("type").notNull(), // "exercise" | "improv"
  title: text("title").notNull(),
  prompt: text("prompt").notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  difficulty: text("difficulty").notNull(),
  focusAreas: text("focus_areas").array(),
  keyHint: text("key_hint"),
  tempoHint: integer("tempo_hint"),
});

export const challengeCompletions = pgTable("challenge_completions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  challengeId: varchar("challenge_id").references(() => dailyChallenges.id).notNull(),
  date: text("date").notNull(),
  notes: text("notes"),
  completedAt: timestamp("completed_at").defaultNow(),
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

export const insertNasDeviceSchema = createInsertSchema(nasDevices).omit({
  id: true,
  lastConnected: true,
  createdAt: true,
});

export const insertNasMusicFileSchema = createInsertSchema(nasMusicFiles).omit({
  id: true,
  lastScanned: true,
});

export const insertDailyAssignmentSchema = createInsertSchema(dailyAssignments).omit({
  id: true,
  completedAt: true,
  createdAt: true,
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
export type NasDevice = typeof nasDevices.$inferSelect;
export type NasMusicFile = typeof nasMusicFiles.$inferSelect;
export type InsertNasDevice = z.infer<typeof insertNasDeviceSchema>;
export type InsertNasMusicFile = z.infer<typeof insertNasMusicFileSchema>;
export type DailyAssignment = typeof dailyAssignments.$inferSelect;
export type InsertDailyAssignment = z.infer<typeof insertDailyAssignmentSchema>;

export const insertDailyChallengeSchema = createInsertSchema(dailyChallenges).omit({ id: true });
export const insertChallengeCompletionSchema = createInsertSchema(challengeCompletions).omit({ id: true, completedAt: true });
export type DailyChallenge = typeof dailyChallenges.$inferSelect;
export type InsertDailyChallenge = z.infer<typeof insertDailyChallengeSchema>;
export type ChallengeCompletion = typeof challengeCompletions.$inferSelect;
export type InsertChallengeCompletion = z.infer<typeof insertChallengeCompletionSchema>;
