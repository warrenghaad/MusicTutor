import { type User, type InsertUser, type Instrument, type LessonPath, type Lesson, type Chord, type Scale, type Song, type UserProgress, type PracticeSettings, type ImprovExercise, type JazzStandard, type ClassicalPiece, type InsertLesson, type InsertChord, type InsertUserProgress, type InsertPracticeSettings, type InsertSong, type InsertImprovExercise, type InsertJazzStandard, type InsertClassicalPiece, type NasDevice, type NasMusicFile, type InsertNasDevice, type InsertNasMusicFile, type DailyAssignment, type InsertDailyAssignment, type NarrativeProgression, type InsertNarrativeProgression } from "@shared/schema";
import { 
  users, instruments, lessonPaths, lessons, chords, scales, songs, 
  improvExercises, jazzStandards, classicalPieces, userProgress, 
  practiceSettings, nasDevices, nasMusicFiles, dailyAssignments, narrativeProgressions 
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lt, like, sql, inArray } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getInstruments(): Promise<Instrument[]>;
  getLessonPaths(instrumentId: string): Promise<LessonPath[]>;
  getLessons(pathId: string): Promise<Lesson[]>;
  getLesson(id: string): Promise<Lesson | undefined>;
  
  getChords(): Promise<Chord[]>;
  getChordsByRoot(root: string): Promise<Chord[]>;
  createChord(chord: InsertChord): Promise<Chord>;
  
  getScales(): Promise<Scale[]>;
  getScalesByRoot(root: string): Promise<Scale[]>;
  
  getSongs(): Promise<Song[]>;
  getSongsByKey(key: string): Promise<Song[]>;
  getSongsByGenre(genre: string): Promise<Song[]>;
  createSong(song: InsertSong): Promise<Song>;
  
  getImprovExercises(instrumentId?: string): Promise<ImprovExercise[]>;
  getImprovExercisesByKey(key: string): Promise<ImprovExercise[]>;
  createImprovExercise(exercise: InsertImprovExercise): Promise<ImprovExercise>;
  
  getJazzStandards(): Promise<JazzStandard[]>;
  getJazzStandardsByKey(key: string): Promise<JazzStandard[]>;
  createJazzStandard(standard: InsertJazzStandard): Promise<JazzStandard>;
  
  getClassicalPieces(): Promise<ClassicalPiece[]>;
  getClassicalPiecesByPeriod(period: string): Promise<ClassicalPiece[]>;
  createClassicalPiece(piece: InsertClassicalPiece): Promise<ClassicalPiece>;
  
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getUserProgressForLesson(userId: string, lessonId: string): Promise<UserProgress | undefined>;
  updateUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  
  getPracticeSettings(userId: string): Promise<PracticeSettings | undefined>;
  updatePracticeSettings(settings: InsertPracticeSettings): Promise<PracticeSettings>;
  
  // NAS device management
  getNasDevices(userId: string): Promise<NasDevice[]>;
  getNasDevice(id: string): Promise<NasDevice | undefined>;
  createNasDevice(device: InsertNasDevice): Promise<NasDevice>;
  updateNasDevice(id: string, device: Partial<NasDevice>): Promise<NasDevice>;
  deleteNasDevice(id: string): Promise<boolean>;
  
  // NAS music files
  getNasMusicFiles(nasDeviceId: string): Promise<NasMusicFile[]>;
  getNasMusicFile(id: string): Promise<NasMusicFile | undefined>;
  createNasMusicFile(file: InsertNasMusicFile): Promise<NasMusicFile>;
  updateNasMusicFile(id: string, file: Partial<NasMusicFile>): Promise<NasMusicFile>;
  deleteNasMusicFile(id: string): Promise<boolean>;
  searchNasMusicFiles(userId: string, query: string): Promise<NasMusicFile[]>;
  
  // Daily assignments
  getDailyAssignments(userId: string): Promise<DailyAssignment[]>;
  getDailyAssignment(id: string): Promise<DailyAssignment | undefined>;
  getDailyAssignmentForDate(userId: string, date: string): Promise<DailyAssignment | undefined>;
  createDailyAssignment(assignment: InsertDailyAssignment): Promise<DailyAssignment>;
  updateDailyAssignment(id: string, assignment: Partial<DailyAssignment>): Promise<DailyAssignment>;
  deleteDailyAssignment(id: string): Promise<boolean>;
  getWeeklyAssignments(userId: string, startDate: string): Promise<DailyAssignment[]>;
  
  // Narrative progressions
  getNarrativeProgressions(userId: string): Promise<NarrativeProgression[]>;
  getNarrativeProgression(id: string): Promise<NarrativeProgression | undefined>;
  createNarrativeProgression(progression: InsertNarrativeProgression): Promise<NarrativeProgression>;
  getNarrativeProgressionsByType(userId: string, type: string): Promise<NarrativeProgression[]>;
  getNarrativeProgressionsByLesson(userId: string, lessonId: string): Promise<NarrativeProgression[]>;
}

// Referenced from blueprint:javascript_database
export class DatabaseStorage implements IStorage {
  constructor() {
    // Note: Initialization moved to explicit bootstrap method
  }

  async initialize() {
    try {
      // Check if instruments exist, if not initialize them
      const existingInstruments = await db.select().from(instruments);
      if (existingInstruments.length === 0) {
        await this.initializeSampleData();
      }
    } catch (error) {
      console.error("Failed to initialize database:", error);
      throw error; // Let caller handle retry logic
    }
  }

  private async initializeSampleData() {
    // Initialize basic instruments
    await db.insert(instruments).values([
      { id: "guitar", name: "guitar", displayName: "Guitar", icon: "fas fa-guitar" },
      { id: "piano", name: "piano", displayName: "Piano", icon: "fas fa-music" },
      { id: "banjo", name: "banjo", displayName: "Banjo", icon: "fas fa-drum" },
      { id: "melody", name: "melody", displayName: "Melodic Harmony", icon: "fas fa-music" }
    ]);

    // Create a demo user for development only
    if (process.env.NODE_ENV !== 'production') {
      const existingUser = await this.getUserByUsername("demo");
      if (!existingUser) {
        await db.insert(users).values({
          id: "user1", // Use the hardcoded ID from routes - TODO: remove hardcoding
          username: "demo",
          email: "demo@example.com",
          password: "$2b$10$dummy.hash.for.demo" // Placeholder - TODO: implement proper auth
        });
      }
    }
  }

  // User methods - Referenced from blueprint:javascript_database
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Instrument methods
  async getInstruments(): Promise<Instrument[]> {
    return await db.select().from(instruments);
  }

  // Lesson path methods
  async getLessonPaths(instrumentId: string): Promise<LessonPath[]> {
    return await db.select().from(lessonPaths).where(eq(lessonPaths.instrumentId, instrumentId));
  }

  // Lesson methods
  async getLessons(pathId: string): Promise<Lesson[]> {
    return await db.select().from(lessons).where(eq(lessons.pathId, pathId));
  }

  async getLesson(id: string): Promise<Lesson | undefined> {
    const [lesson] = await db.select().from(lessons).where(eq(lessons.id, id));
    return lesson || undefined;
  }

  // Chord methods
  async getChords(): Promise<Chord[]> {
    return await db.select().from(chords);
  }

  async getChordsByRoot(root: string): Promise<Chord[]> {
    return await db.select().from(chords).where(eq(chords.root, root));
  }

  async createChord(chord: InsertChord): Promise<Chord> {
    const [newChord] = await db.insert(chords).values(chord).returning();
    return newChord;
  }

  // Scale methods
  async getScales(): Promise<Scale[]> {
    return await db.select().from(scales);
  }

  async getScalesByRoot(root: string): Promise<Scale[]> {
    return await db.select().from(scales).where(eq(scales.root, root));
  }

  // Song methods
  async getSongs(): Promise<Song[]> {
    return await db.select().from(songs);
  }

  async getSongsByKey(key: string): Promise<Song[]> {
    return await db.select().from(songs).where(eq(songs.key, key));
  }

  async getSongsByGenre(genre: string): Promise<Song[]> {
    return await db.select().from(songs).where(eq(songs.genre, genre));
  }

  async createSong(song: InsertSong): Promise<Song> {
    const [newSong] = await db.insert(songs).values(song).returning();
    return newSong;
  }

  // Improvisation exercise methods
  async getImprovExercises(instrumentId?: string): Promise<ImprovExercise[]> {
    if (instrumentId) {
      return await db.select().from(improvExercises).where(eq(improvExercises.instrumentId, instrumentId));
    }
    return await db.select().from(improvExercises);
  }

  async getImprovExercisesByKey(key: string): Promise<ImprovExercise[]> {
    return await db.select().from(improvExercises).where(eq(improvExercises.key, key));
  }

  async createImprovExercise(exercise: InsertImprovExercise): Promise<ImprovExercise> {
    const [newExercise] = await db.insert(improvExercises).values(exercise).returning();
    return newExercise;
  }

  // Jazz standards methods
  async getJazzStandards(): Promise<JazzStandard[]> {
    return await db.select().from(jazzStandards);
  }

  async getJazzStandardsByKey(key: string): Promise<JazzStandard[]> {
    return await db.select().from(jazzStandards).where(sql`${key} = ANY(${jazzStandards.commonKeys})`);
  }

  async createJazzStandard(standard: InsertJazzStandard): Promise<JazzStandard> {
    const [newStandard] = await db.insert(jazzStandards).values(standard).returning();
    return newStandard;
  }

  // Classical pieces methods
  async getClassicalPieces(): Promise<ClassicalPiece[]> {
    return await db.select().from(classicalPieces);
  }

  async getClassicalPiecesByPeriod(period: string): Promise<ClassicalPiece[]> {
    return await db.select().from(classicalPieces).where(eq(classicalPieces.period, period));
  }

  async createClassicalPiece(piece: InsertClassicalPiece): Promise<ClassicalPiece> {
    const [newPiece] = await db.insert(classicalPieces).values(piece).returning();
    return newPiece;
  }

  // User progress methods
  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return await db.select().from(userProgress).where(eq(userProgress.userId, userId));
  }

  async getUserProgressForLesson(userId: string, lessonId: string): Promise<UserProgress | undefined> {
    const [progress] = await db.select().from(userProgress).where(
      and(eq(userProgress.userId, userId), eq(userProgress.lessonId, lessonId))
    );
    return progress || undefined;
  }

  async updateUserProgress(progress: InsertUserProgress): Promise<UserProgress> {
    const existing = await this.getUserProgressForLesson(progress.userId, progress.lessonId);
    if (existing) {
      const [updated] = await db.update(userProgress)
        .set(progress)
        .where(eq(userProgress.id, existing.id))
        .returning();
      return updated;
    } else {
      const [newProgress] = await db.insert(userProgress).values(progress).returning();
      return newProgress;
    }
  }

  // Practice settings methods
  async getPracticeSettings(userId: string): Promise<PracticeSettings | undefined> {
    const [settings] = await db.select().from(practiceSettings).where(eq(practiceSettings.userId, userId));
    return settings || undefined;
  }

  async updatePracticeSettings(settings: InsertPracticeSettings): Promise<PracticeSettings> {
    const existing = await this.getPracticeSettings(settings.userId);
    if (existing) {
      const [updated] = await db.update(practiceSettings)
        .set(settings)
        .where(eq(practiceSettings.id, existing.id))
        .returning();
      return updated;
    } else {
      const [newSettings] = await db.insert(practiceSettings).values(settings).returning();
      return newSettings;
    }
  }

  // NAS device methods
  async getNasDevices(userId: string): Promise<NasDevice[]> {
    return await db.select().from(nasDevices).where(eq(nasDevices.userId, userId));
  }

  async getNasDevice(id: string): Promise<NasDevice | undefined> {
    const [device] = await db.select().from(nasDevices).where(eq(nasDevices.id, id));
    return device || undefined;
  }

  async createNasDevice(device: InsertNasDevice): Promise<NasDevice> {
    const [newDevice] = await db.insert(nasDevices).values(device).returning();
    return newDevice;
  }

  async updateNasDevice(id: string, deviceUpdate: Partial<NasDevice>): Promise<NasDevice> {
    const [updated] = await db.update(nasDevices)
      .set(deviceUpdate)
      .where(eq(nasDevices.id, id))
      .returning();
    return updated;
  }

  async deleteNasDevice(id: string): Promise<boolean> {
    const result = await db.delete(nasDevices).where(eq(nasDevices.id, id)).returning({ id: nasDevices.id });
    return result.length > 0;
  }

  // NAS music file methods
  async getNasMusicFiles(nasDeviceId: string): Promise<NasMusicFile[]> {
    return await db.select().from(nasMusicFiles).where(eq(nasMusicFiles.nasDeviceId, nasDeviceId));
  }

  async getNasMusicFile(id: string): Promise<NasMusicFile | undefined> {
    const [file] = await db.select().from(nasMusicFiles).where(eq(nasMusicFiles.id, id));
    return file || undefined;
  }

  async createNasMusicFile(file: InsertNasMusicFile): Promise<NasMusicFile> {
    const [newFile] = await db.insert(nasMusicFiles).values(file).returning();
    return newFile;
  }

  async updateNasMusicFile(id: string, fileUpdate: Partial<NasMusicFile>): Promise<NasMusicFile> {
    const [updated] = await db.update(nasMusicFiles)
      .set(fileUpdate)
      .where(eq(nasMusicFiles.id, id))
      .returning();
    return updated;
  }

  async deleteNasMusicFile(id: string): Promise<boolean> {
    const result = await db.delete(nasMusicFiles).where(eq(nasMusicFiles.id, id)).returning({ id: nasMusicFiles.id });
    return result.length > 0;
  }

  async searchNasMusicFiles(userId: string, query: string): Promise<NasMusicFile[]> {
    const userDevices = await this.getNasDevices(userId);
    const deviceIds = userDevices.map(d => d.id);
    
    if (deviceIds.length === 0) return [];
    
    return await db.select().from(nasMusicFiles).where(
      and(
        inArray(nasMusicFiles.nasDeviceId, deviceIds),
        like(nasMusicFiles.fileName, `%${query}%`)
      )
    );
  }

  // Daily assignment methods
  async getDailyAssignments(userId: string): Promise<DailyAssignment[]> {
    return await db.select().from(dailyAssignments).where(eq(dailyAssignments.userId, userId));
  }

  async getDailyAssignment(id: string): Promise<DailyAssignment | undefined> {
    const [assignment] = await db.select().from(dailyAssignments).where(eq(dailyAssignments.id, id));
    return assignment || undefined;
  }

  async getDailyAssignmentForDate(userId: string, date: string): Promise<DailyAssignment | undefined> {
    const [assignment] = await db.select().from(dailyAssignments).where(
      and(eq(dailyAssignments.userId, userId), eq(dailyAssignments.date, date))
    );
    return assignment || undefined;
  }

  async createDailyAssignment(assignment: InsertDailyAssignment): Promise<DailyAssignment> {
    const [newAssignment] = await db.insert(dailyAssignments).values(assignment).returning();
    return newAssignment;
  }

  async updateDailyAssignment(id: string, assignmentUpdate: Partial<DailyAssignment>): Promise<DailyAssignment> {
    const [updated] = await db.update(dailyAssignments)
      .set(assignmentUpdate)
      .where(eq(dailyAssignments.id, id))
      .returning();
    return updated;
  }

  async deleteDailyAssignment(id: string): Promise<boolean> {
    const result = await db.delete(dailyAssignments).where(eq(dailyAssignments.id, id)).returning({ id: dailyAssignments.id });
    return result.length > 0;
  }

  async getWeeklyAssignments(userId: string, startDate: string): Promise<DailyAssignment[]> {
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(start.getDate() + 7);
    
    return await db.select().from(dailyAssignments).where(
      and(
        eq(dailyAssignments.userId, userId),
        gte(dailyAssignments.date, startDate),
        lt(dailyAssignments.date, end.toISOString().split('T')[0])
      )
    );
  }

  // Narrative progression methods
  async getNarrativeProgressions(userId: string): Promise<NarrativeProgression[]> {
    return await db.select().from(narrativeProgressions).where(eq(narrativeProgressions.userId, userId));
  }

  async getNarrativeProgression(id: string): Promise<NarrativeProgression | undefined> {
    const [progression] = await db.select().from(narrativeProgressions).where(eq(narrativeProgressions.id, id));
    return progression || undefined;
  }

  async createNarrativeProgression(progression: InsertNarrativeProgression): Promise<NarrativeProgression> {
    const [newProgression] = await db.insert(narrativeProgressions).values(progression).returning();
    return newProgression;
  }

  async getNarrativeProgressionsByType(userId: string, type: string): Promise<NarrativeProgression[]> {
    return await db.select().from(narrativeProgressions).where(
      and(eq(narrativeProgressions.userId, userId), eq(narrativeProgressions.type, type))
    );
  }

  async getNarrativeProgressionsByLesson(userId: string, lessonId: string): Promise<NarrativeProgression[]> {
    return await db.select().from(narrativeProgressions).where(
      and(eq(narrativeProgressions.userId, userId), eq(narrativeProgressions.lessonId, lessonId))
    );
  }
}

export const storage = new DatabaseStorage();