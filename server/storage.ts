import { type User, type InsertUser, type Instrument, type LessonPath, type Lesson, type Chord, type Scale, type Song, type UserProgress, type PracticeSettings, type InsertLesson, type InsertChord, type InsertUserProgress, type InsertPracticeSettings } from "@shared/schema";
import { randomUUID } from "crypto";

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
  
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getUserProgressForLesson(userId: string, lessonId: string): Promise<UserProgress | undefined>;
  updateUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  
  getPracticeSettings(userId: string): Promise<PracticeSettings | undefined>;
  updatePracticeSettings(settings: InsertPracticeSettings): Promise<PracticeSettings>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private instruments: Map<string, Instrument>;
  private lessonPaths: Map<string, LessonPath>;
  private lessons: Map<string, Lesson>;
  private chords: Map<string, Chord>;
  private scales: Map<string, Scale>;
  private songs: Map<string, Song>;
  private userProgress: Map<string, UserProgress>;
  private practiceSettings: Map<string, PracticeSettings>;

  constructor() {
    this.users = new Map();
    this.instruments = new Map();
    this.lessonPaths = new Map();
    this.lessons = new Map();
    this.chords = new Map();
    this.scales = new Map();
    this.songs = new Map();
    this.userProgress = new Map();
    this.practiceSettings = new Map();
    
    this.initializeData();
  }

  private initializeData() {
    // Initialize instruments
    const guitar: Instrument = { id: "guitar", name: "guitar", displayName: "Guitar", icon: "fas fa-guitar" };
    const piano: Instrument = { id: "piano", name: "piano", displayName: "Piano", icon: "fas fa-music" };
    const banjo: Instrument = { id: "banjo", name: "banjo", displayName: "Banjo", icon: "fas fa-drum" };
    
    this.instruments.set(guitar.id, guitar);
    this.instruments.set(piano.id, piano);
    this.instruments.set(banjo.id, banjo);

    // Initialize lesson paths
    const guitarFundamentals: LessonPath = {
      id: "guitar-fundamentals",
      instrumentId: "guitar",
      name: "Guitar Theory Fundamentals",
      description: "Learn the basics of guitar theory through improvisation",
      difficulty: "beginner",
      order: 1
    };
    this.lessonPaths.set(guitarFundamentals.id, guitarFundamentals);

    // Initialize lessons
    const chordConstruction: Lesson = {
      id: "chord-construction",
      pathId: "guitar-fundamentals",
      title: "Chord Construction & Intervals",
      description: "Learn how chords are built using intervals and understand the relationship between notes on the fretboard.",
      content: {
        theory: "An interval is the distance between two notes. Understanding intervals is crucial for building chords and understanding harmony.",
        examples: [
          { name: "Perfect Unison", semitones: 0 },
          { name: "Major 3rd", semitones: 4 },
          { name: "Perfect 5th", semitones: 7 }
        ],
        exercises: [
          { chord: "F Major", notes: ["F", "A", "C"] },
          { chord: "G Major", notes: ["G", "B", "D"] },
          { chord: "A Minor", notes: ["A", "C", "E"] }
        ]
      },
      duration: 15,
      order: 1,
      prerequisites: []
    };
    this.lessons.set(chordConstruction.id, chordConstruction);

    // Initialize chords
    const cMajor: Chord = {
      id: "c-major",
      name: "C Major",
      root: "C",
      quality: "major",
      notes: ["C", "E", "G"],
      fingerings: {
        guitar: { frets: "x-3-2-0-1-0", fingers: [0, 3, 2, 0, 1, 0] },
        piano: { leftHand: ["C3"], rightHand: ["C4", "E4", "G4"] }
      }
    };
    this.chords.set(cMajor.id, cMajor);

    // Initialize basic practice settings
    const defaultSettings: PracticeSettings = {
      id: "default-settings",
      userId: "default",
      metronomeEnabled: false,
      bpm: 120,
      clickSound: "default",
      practiceGoal: 30
    };
    this.practiceSettings.set(defaultSettings.id, defaultSettings);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  async getInstruments(): Promise<Instrument[]> {
    return Array.from(this.instruments.values());
  }

  async getLessonPaths(instrumentId: string): Promise<LessonPath[]> {
    return Array.from(this.lessonPaths.values()).filter(path => path.instrumentId === instrumentId);
  }

  async getLessons(pathId: string): Promise<Lesson[]> {
    return Array.from(this.lessons.values()).filter(lesson => lesson.pathId === pathId).sort((a, b) => a.order - b.order);
  }

  async getLesson(id: string): Promise<Lesson | undefined> {
    return this.lessons.get(id);
  }

  async getChords(): Promise<Chord[]> {
    return Array.from(this.chords.values());
  }

  async getChordsByRoot(root: string): Promise<Chord[]> {
    return Array.from(this.chords.values()).filter(chord => chord.root === root);
  }

  async createChord(insertChord: InsertChord): Promise<Chord> {
    const id = randomUUID();
    const chord: Chord = { ...insertChord, id };
    this.chords.set(id, chord);
    return chord;
  }

  async getScales(): Promise<Scale[]> {
    return Array.from(this.scales.values());
  }

  async getScalesByRoot(root: string): Promise<Scale[]> {
    return Array.from(this.scales.values()).filter(scale => scale.root === root);
  }

  async getSongs(): Promise<Song[]> {
    return Array.from(this.songs.values());
  }

  async getSongsByKey(key: string): Promise<Song[]> {
    return Array.from(this.songs.values()).filter(song => song.key === key);
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(progress => progress.userId === userId);
  }

  async getUserProgressForLesson(userId: string, lessonId: string): Promise<UserProgress | undefined> {
    return Array.from(this.userProgress.values()).find(progress => 
      progress.userId === userId && progress.lessonId === lessonId
    );
  }

  async updateUserProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const existing = await this.getUserProgressForLesson(insertProgress.userId, insertProgress.lessonId);
    
    if (existing) {
      const updated: UserProgress = { ...existing, ...insertProgress, lastAccessed: new Date() };
      this.userProgress.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const progress: UserProgress = { ...insertProgress, id, lastAccessed: new Date() };
      this.userProgress.set(id, progress);
      return progress;
    }
  }

  async getPracticeSettings(userId: string): Promise<PracticeSettings | undefined> {
    return Array.from(this.practiceSettings.values()).find(settings => settings.userId === userId);
  }

  async updatePracticeSettings(insertSettings: InsertPracticeSettings): Promise<PracticeSettings> {
    const existing = await this.getPracticeSettings(insertSettings.userId);
    
    if (existing) {
      const updated: PracticeSettings = { ...existing, ...insertSettings };
      this.practiceSettings.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const settings: PracticeSettings = { ...insertSettings, id };
      this.practiceSettings.set(id, settings);
      return settings;
    }
  }
}

export const storage = new MemStorage();
