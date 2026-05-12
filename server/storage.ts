import { type User, type InsertUser, type Instrument, type LessonPath, type Lesson, type Chord, type Scale, type Song, type UserProgress, type PracticeSettings, type ImprovExercise, type JazzStandard, type ClassicalPiece, type InsertLesson, type InsertChord, type InsertUserProgress, type InsertPracticeSettings, type InsertSong, type InsertImprovExercise, type InsertJazzStandard, type InsertClassicalPiece, type NasDevice, type NasMusicFile, type InsertNasDevice, type InsertNasMusicFile, type DailyAssignment, type InsertDailyAssignment, type DailyChallenge, type InsertDailyChallenge, type ChallengeCompletion, type InsertChallengeCompletion } from "@shared/schema";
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

  // Daily challenges
  getDailyChallenges(instrumentId?: string): Promise<DailyChallenge[]>;
  getDailyChallenge(id: string): Promise<DailyChallenge | undefined>;
  createDailyChallenge(challenge: InsertDailyChallenge): Promise<DailyChallenge>;
  getTodaysChallenges(date: string): Promise<DailyChallenge[]>;
  getChallengeCompletion(userId: string, challengeId: string, date: string): Promise<ChallengeCompletion | undefined>;
  createChallengeCompletion(completion: InsertChallengeCompletion): Promise<ChallengeCompletion>;
  getChallengeCompletionsForUser(userId: string): Promise<ChallengeCompletion[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private instruments: Map<string, Instrument>;
  private lessonPaths: Map<string, LessonPath>;
  private lessons: Map<string, Lesson>;
  private chords: Map<string, Chord>;
  private scales: Map<string, Scale>;
  private songs: Map<string, Song>;
  private improvExercises: Map<string, ImprovExercise>;
  private jazzStandards: Map<string, JazzStandard>;
  private classicalPieces: Map<string, ClassicalPiece>;
  private userProgress: Map<string, UserProgress>;
  private practiceSettings: Map<string, PracticeSettings>;
  private nasDevices: Map<string, NasDevice>;
  private nasMusicFiles: Map<string, NasMusicFile>;
  private dailyAssignments: Map<string, DailyAssignment>;
  private dailyChallenges: Map<string, DailyChallenge>;
  private challengeCompletions: Map<string, ChallengeCompletion>;

  constructor() {
    this.users = new Map();
    this.instruments = new Map();
    this.lessonPaths = new Map();
    this.lessons = new Map();
    this.chords = new Map();
    this.scales = new Map();
    this.songs = new Map();
    this.improvExercises = new Map();
    this.jazzStandards = new Map();
    this.classicalPieces = new Map();
    this.userProgress = new Map();
    this.practiceSettings = new Map();
    this.nasDevices = new Map();
    this.nasMusicFiles = new Map();
    this.dailyAssignments = new Map();
    this.dailyChallenges = new Map();
    this.challengeCompletions = new Map();
    
    this.initializeData();
    this.initializeDailyChallenges();
  }

  private initializeData() {
    // Initialize instruments
    const guitar: Instrument = { id: "guitar", name: "guitar", displayName: "Guitar", icon: "fas fa-guitar" };
    const piano: Instrument = { id: "piano", name: "piano", displayName: "Piano", icon: "fas fa-music" };
    const banjo: Instrument = { id: "banjo", name: "banjo", displayName: "Banjo", icon: "fas fa-drum" };
    const melody: Instrument = { id: "melody", name: "melody", displayName: "Melodic Harmony", icon: "fas fa-music" };
    
    this.instruments.set(guitar.id, guitar);
    this.instruments.set(piano.id, piano);
    this.instruments.set(banjo.id, banjo);
    this.instruments.set(melody.id, melody);

    // Initialize lesson paths - Guitar (Advanced)
    const guitarImprov: LessonPath = {
      id: "guitar-improv",
      instrumentId: "guitar",
      name: "Guitar Improvisation & Theory",
      description: "Advanced fretboard exploration and improvisation techniques",
      difficulty: "advanced",
      order: 1
    };
    this.lessonPaths.set(guitarImprov.id, guitarImprov);

    // Piano paths
    const pianoHarmony: LessonPath = {
      id: "piano-harmony",
      instrumentId: "piano",
      name: "Structured Piano Harmony",
      description: "Chord progressions, voice leading, and harmonic analysis",
      difficulty: "intermediate",
      order: 1
    };
    this.lessonPaths.set(pianoHarmony.id, pianoHarmony);

    // Banjo paths
    const banjoArrangements: LessonPath = {
      id: "banjo-arrangements",
      instrumentId: "banjo",
      name: "Banjo Song Arrangements",
      description: "Convert pop songs and learn classical banjo pieces",
      difficulty: "intermediate",
      order: 1
    };
    this.lessonPaths.set(banjoArrangements.id, banjoArrangements);

    // Initialize advanced lessons
    const fretboardExploration: Lesson = {
      id: "fretboard-exploration",
      pathId: "guitar-improv",
      title: "Fretboard Geography for Improvisation",
      description: "Master fretboard visualization and position playing for fluid improvisation",
      content: {
        theory: "Understanding the fretboard as a complete system of intervals and patterns enables fluid movement and expression.",
        concepts: ["CAGED system", "Interval patterns", "Position playing", "Modal fingerings"],
        exercises: [
          { name: "Circle of Fifths Navigation", description: "Move through all keys using position shifts" },
          { name: "Interval Mapping", description: "Visualize 3rds, 5ths, and 7ths across positions" },
          { name: "Modal Exploration", description: "Practice Dorian and Mixolydian in all positions" }
        ]
      },
      duration: 20,
      order: 1,
      prerequisites: []
    };
    this.lessons.set(fretboardExploration.id, fretboardExploration);

    const pianoVoicing: Lesson = {
      id: "piano-voicing",
      pathId: "piano-harmony",
      title: "Advanced Chord Voicings & Progressions",
      description: "Explore sophisticated voicing techniques and voice leading",
      content: {
        theory: "Voice leading and chord voicing create the harmonic foundation for sophisticated musical expression.",
        concepts: ["Rootless voicings", "Voice leading", "Reharmonization", "Modal interchange"],
        progressions: [
          { name: "ii-V-I Variations", chords: ["Dm9", "G13", "Cmaj9"] },
          { name: "Circle Progression", chords: ["C", "Am", "F", "G"] },
          { name: "Tritone Substitution", chords: ["Dm7", "Db7", "Cmaj7"] }
        ]
      },
      duration: 25,
      order: 1,
      prerequisites: []
    };
    this.lessons.set(pianoVoicing.id, pianoVoicing);

    const banjoArrangement: Lesson = {
      id: "banjo-pop-arrangement",
      pathId: "banjo-arrangements",
      title: "Pop Song Arrangement Techniques",
      description: "Learn to arrange contemporary songs for banjo and ensemble",
      content: {
        theory: "Arranging popular music requires understanding both the original harmonic content and the banjo's unique voice.",
        concepts: ["Chord reduction", "Fingerpicking patterns", "Ensemble writing", "Style adaptation"],
        examples: [
          { song: "Yesterday", techniques: ["Fingerpicking", "Chord melody"] },
          { song: "Hotel California", techniques: ["Arpeggiated accompaniment", "Lead lines"] }
        ]
      },
      duration: 30,
      order: 1,
      prerequisites: []
    };
    this.lessons.set(banjoArrangement.id, banjoArrangement);

    // Initialize advanced chords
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

    const dm9: Chord = {
      id: "dm9",
      name: "Dm9",
      root: "D",
      quality: "minor9",
      notes: ["D", "F", "A", "C", "E"],
      fingerings: {
        guitar: { frets: "x-5-3-5-5-5", fingers: [0, 3, 1, 2, 4, 4] },
        piano: { leftHand: ["D3"], rightHand: ["F4", "C5", "E5"] }
      }
    };
    this.chords.set(dm9.id, dm9);

    const g13: Chord = {
      id: "g13",
      name: "G13",
      root: "G",
      quality: "dominant13",
      notes: ["G", "B", "D", "F", "A", "E"],
      fingerings: {
        guitar: { frets: "3-x-3-4-5-5", fingers: [1, 0, 2, 3, 4, 4] },
        piano: { leftHand: ["G3"], rightHand: ["B4", "E5", "A5"] }
      }
    };
    this.chords.set(g13.id, g13);

    // Initialize improvisation exercises
    const modalImprov: ImprovExercise = {
      id: "dorian-improv",
      title: "Dorian Mode Exploration",
      description: "Practice improvising with Dorian mode over minor ii-V progressions",
      instrumentId: "guitar",
      chordProgression: ["Dm7", "G7", "Dm7", "G7"],
      scaleOptions: ["D Dorian", "G Mixolydian"],
      key: "D",
      tempo: 120,
      difficulty: "intermediate",
      concepts: ["modes", "minor ii-V", "melodic development"],
      backingTrack: "/audio/dorian-backing.mp3"
    };
    this.improvExercises.set(modalImprov.id, modalImprov);

    // Initialize jazz standards
    const autumnLeaves: JazzStandard = {
      id: "autumn-leaves",
      title: "Autumn Leaves",
      composer: "Joseph Kosma",
      form: "AABA",
      chordProgression: {
        A: ["Cm7", "F7", "BbMaj7", "EbMaj7", "Am7b5", "D7", "Gm"],
        B: ["Am7b5", "D7", "Gm", "Gm", "Cm7", "F7", "BbMaj7"]
      },
      commonKeys: ["Bb", "G", "F"],
      difficulty: "intermediate",
      style: "swing",
      recommendedApproaches: {
        guitar: "Focus on chord melody and single-note improvisation",
        piano: "Practice rootless voicings and linear improvisation"
      }
    };
    this.jazzStandards.set(autumnLeaves.id, autumnLeaves);

    // Initialize classical pieces
    const invention13: ClassicalPiece = {
      id: "bach-invention-13",
      title: "Invention No. 13 in A minor",
      composer: "Johann Sebastian Bach",
      period: "baroque",
      difficulty: "intermediate",
      key: "A minor",
      timeSignature: "3/4",
      techniques: ["counterpoint", "two-voice independence", "imitation"],
      practiceNotes: "Focus on maintaining independence between hands while achieving musical phrasing",
      sheetMusic: "/scores/bach-invention-13.pdf"
    };
    this.classicalPieces.set(invention13.id, invention13);

    // Initialize songs
    const yesterday: Song = {
      id: "yesterday",
      title: "Yesterday",
      artist: "The Beatles",
      key: "F",
      originalKey: "F",
      tempo: 72,
      chordProgression: ["F", "Em7b5", "A7", "Dm", "Dm/C", "Bb", "C7", "F"],
      arrangements: {
        banjo: {
          tuning: "gDGBD",
          style: "fingerpicking",
          techniques: ["chord melody", "bass runs"]
        },
        guitar: {
          capo: 0,
          style: "fingerstyle",
          techniques: ["Travis picking", "melody harmonization"]
        }
      },
      genre: "pop",
      difficulty: "intermediate",
      tags: ["ballad", "pop classic", "fingerpicking"]
    };
    this.songs.set(yesterday.id, yesterday);

    // Initialize basic practice settings
    const defaultSettings: PracticeSettings = {
      id: "default-settings",
      userId: "default",
      metronomeEnabled: false,
      bpm: 120,
      clickSound: "default",
      practiceGoal: 60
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

  async getSongsByGenre(genre: string): Promise<Song[]> {
    return Array.from(this.songs.values()).filter(song => song.genre === genre);
  }

  async createSong(insertSong: InsertSong): Promise<Song> {
    const id = randomUUID();
    const song: Song = { ...insertSong, id };
    this.songs.set(id, song);
    return song;
  }

  async getImprovExercises(instrumentId?: string): Promise<ImprovExercise[]> {
    const exercises = Array.from(this.improvExercises.values());
    return instrumentId ? exercises.filter(ex => ex.instrumentId === instrumentId) : exercises;
  }

  async getImprovExercisesByKey(key: string): Promise<ImprovExercise[]> {
    return Array.from(this.improvExercises.values()).filter(exercise => exercise.key === key);
  }

  async createImprovExercise(insertExercise: InsertImprovExercise): Promise<ImprovExercise> {
    const id = randomUUID();
    const exercise: ImprovExercise = { ...insertExercise, id };
    this.improvExercises.set(id, exercise);
    return exercise;
  }

  async getJazzStandards(): Promise<JazzStandard[]> {
    return Array.from(this.jazzStandards.values());
  }

  async getJazzStandardsByKey(key: string): Promise<JazzStandard[]> {
    return Array.from(this.jazzStandards.values()).filter(standard => 
      standard.commonKeys.includes(key)
    );
  }

  async createJazzStandard(insertStandard: InsertJazzStandard): Promise<JazzStandard> {
    const id = randomUUID();
    const standard: JazzStandard = { ...insertStandard, id };
    this.jazzStandards.set(id, standard);
    return standard;
  }

  async getClassicalPieces(): Promise<ClassicalPiece[]> {
    return Array.from(this.classicalPieces.values());
  }

  async getClassicalPiecesByPeriod(period: string): Promise<ClassicalPiece[]> {
    return Array.from(this.classicalPieces.values()).filter(piece => piece.period === period);
  }

  async createClassicalPiece(insertPiece: InsertClassicalPiece): Promise<ClassicalPiece> {
    const id = randomUUID();
    const piece: ClassicalPiece = { ...insertPiece, id };
    this.classicalPieces.set(id, piece);
    return piece;
  }

  // NAS device management
  async getNasDevices(userId: string): Promise<NasDevice[]> {
    return Array.from(this.nasDevices.values()).filter(device => device.userId === userId);
  }

  async getNasDevice(id: string): Promise<NasDevice | undefined> {
    return this.nasDevices.get(id);
  }

  async createNasDevice(insertDevice: InsertNasDevice): Promise<NasDevice> {
    const id = randomUUID();
    const device: NasDevice = { 
      ...insertDevice, 
      id,
      lastConnected: null,
      createdAt: new Date()
    };
    this.nasDevices.set(id, device);
    return device;
  }

  async updateNasDevice(id: string, updateData: Partial<NasDevice>): Promise<NasDevice> {
    const existing = this.nasDevices.get(id);
    if (!existing) {
      throw new Error(`NAS device ${id} not found`);
    }
    const updated: NasDevice = { ...existing, ...updateData };
    this.nasDevices.set(id, updated);
    return updated;
  }

  async deleteNasDevice(id: string): Promise<boolean> {
    return this.nasDevices.delete(id);
  }

  // NAS music files
  async getNasMusicFiles(nasDeviceId: string): Promise<NasMusicFile[]> {
    return Array.from(this.nasMusicFiles.values()).filter(file => file.nasDeviceId === nasDeviceId);
  }

  async getNasMusicFile(id: string): Promise<NasMusicFile | undefined> {
    return this.nasMusicFiles.get(id);
  }

  async createNasMusicFile(insertFile: InsertNasMusicFile): Promise<NasMusicFile> {
    const id = randomUUID();
    const file: NasMusicFile = { 
      ...insertFile, 
      id,
      lastScanned: new Date()
    };
    this.nasMusicFiles.set(id, file);
    return file;
  }

  async updateNasMusicFile(id: string, updateData: Partial<NasMusicFile>): Promise<NasMusicFile> {
    const existing = this.nasMusicFiles.get(id);
    if (!existing) {
      throw new Error(`NAS music file ${id} not found`);
    }
    const updated: NasMusicFile = { ...existing, ...updateData };
    this.nasMusicFiles.set(id, updated);
    return updated;
  }

  async deleteNasMusicFile(id: string): Promise<boolean> {
    return this.nasMusicFiles.delete(id);
  }

  async searchNasMusicFiles(userId: string, query: string): Promise<NasMusicFile[]> {
    const userDevices = await this.getNasDevices(userId);
    const deviceIds = userDevices.map(d => d.id);
    
    const lowerQuery = query.toLowerCase();
    return Array.from(this.nasMusicFiles.values()).filter(file => 
      deviceIds.includes(file.nasDeviceId) &&
      (file.title?.toLowerCase().includes(lowerQuery) ||
       file.artist?.toLowerCase().includes(lowerQuery) ||
       file.album?.toLowerCase().includes(lowerQuery) ||
       file.fileName.toLowerCase().includes(lowerQuery))
    );
  }

  // Daily assignments implementation
  async getDailyAssignments(userId: string): Promise<DailyAssignment[]> {
    return Array.from(this.dailyAssignments.values()).filter(assignment => assignment.userId === userId);
  }

  async getDailyAssignment(id: string): Promise<DailyAssignment | undefined> {
    return this.dailyAssignments.get(id);
  }

  async getDailyAssignmentForDate(userId: string, date: string): Promise<DailyAssignment | undefined> {
    return Array.from(this.dailyAssignments.values()).find(assignment => 
      assignment.userId === userId && assignment.date === date
    );
  }

  async createDailyAssignment(assignment: InsertDailyAssignment): Promise<DailyAssignment> {
    const id = randomUUID();
    const newAssignment: DailyAssignment = {
      id,
      ...assignment,
      completed: false,
      timeSpent: 0,
      completedAt: null,
      createdAt: new Date(),
    };
    this.dailyAssignments.set(id, newAssignment);
    return newAssignment;
  }

  async updateDailyAssignment(id: string, updateData: Partial<DailyAssignment>): Promise<DailyAssignment> {
    const existing = this.dailyAssignments.get(id);
    if (!existing) {
      throw new Error(`Daily assignment ${id} not found`);
    }
    const updated: DailyAssignment = { ...existing, ...updateData };
    this.dailyAssignments.set(id, updated);
    return updated;
  }

  async deleteDailyAssignment(id: string): Promise<boolean> {
    return this.dailyAssignments.delete(id);
  }

  // Daily challenges
  private initializeDailyChallenges() {
    const seed: InsertDailyChallenge[] = [
      // Guitar
      { instrumentId: "guitar", type: "exercise", title: "Spider Walk Warmup", prompt: "Play the chromatic 1-2-3-4 spider exercise across all six strings, ascending and descending. Keep fingers close to the frets and use a metronome.", durationMinutes: 5, difficulty: "beginner", focusAreas: ["technique", "dexterity"], keyHint: null, tempoHint: 70 },
      { instrumentId: "guitar", type: "improv", title: "Wistful Improvisation", prompt: "Loop the progression Em - Cmaj7 - G - D and improvise a melodic line using only E minor pentatonic. Aim for long, breathing phrases — no licks.", durationMinutes: 8, difficulty: "intermediate", focusAreas: ["phrasing", "pentatonic"], keyHint: "E minor", tempoHint: 75 },
      { instrumentId: "guitar", type: "exercise", title: "Triad Inversions on Strings 1-2-3", prompt: "Play C major triad in root, 1st, and 2nd inversion using the top three strings. Repeat for F and G. Say each chord tone aloud.", durationMinutes: 7, difficulty: "intermediate", focusAreas: ["voicings", "fretboard"], keyHint: "C major", tempoHint: null },
      { instrumentId: "guitar", type: "improv", title: "One-String Solo", prompt: "Restrict yourself to the B string only and solo over a 12-bar blues in A. Focus on rhythm and motivic development.", durationMinutes: 6, difficulty: "intermediate", focusAreas: ["blues", "constraint"], keyHint: "A", tempoHint: 90 },
      { instrumentId: "guitar", type: "exercise", title: "Drop-2 Voicing Cycle", prompt: "Cycle Cmaj7 → Am7 → Dm7 → G7 using drop-2 voicings on the middle four strings. Keep voice leading smooth.", durationMinutes: 8, difficulty: "advanced", focusAreas: ["voice leading", "jazz"], keyHint: "C", tempoHint: 80 },
      { instrumentId: "guitar", type: "improv", title: "Story in Three Phrases", prompt: "Improvise three short phrases over a Dm vamp: question, answer, conclusion. Record and listen back.", durationMinutes: 7, difficulty: "intermediate", focusAreas: ["phrasing", "narrative"], keyHint: "D minor", tempoHint: 85 },
      { instrumentId: "guitar", type: "exercise", title: "CAGED Position Shift", prompt: "Play a G major scale through all five CAGED positions without stopping. Connect positions with a single sliding note.", durationMinutes: 10, difficulty: "advanced", focusAreas: ["fretboard", "scales"], keyHint: "G major", tempoHint: 90 },

      // Piano
      { instrumentId: "piano", type: "exercise", title: "Hanon #1 Slow", prompt: "Play Hanon exercise #1 hands together, very slowly, listening for evenness between fingers.", durationMinutes: 5, difficulty: "beginner", focusAreas: ["technique", "evenness"], keyHint: "C major", tempoHint: 60 },
      { instrumentId: "piano", type: "improv", title: "Two-Chord Meditation", prompt: "Loop Cmaj7 → Fmaj7 in the left hand. Improvise in the right hand using only white keys, exploring space and silence.", durationMinutes: 8, difficulty: "beginner", focusAreas: ["modal", "space"], keyHint: "C Lydian", tempoHint: 70 },
      { instrumentId: "piano", type: "exercise", title: "Rootless ii-V-I in Three Keys", prompt: "Play rootless Dm9 → G13 → Cmaj9 voicings. Then transpose to F and Bb. Keep the top voice singing.", durationMinutes: 10, difficulty: "advanced", focusAreas: ["jazz voicings", "voice leading"], keyHint: "C", tempoHint: 80 },
      { instrumentId: "piano", type: "improv", title: "Reharmonize Twinkle Twinkle", prompt: "Play the Twinkle Twinkle melody but reharmonize each phrase with at least one secondary dominant or borrowed chord.", durationMinutes: 8, difficulty: "intermediate", focusAreas: ["reharmonization"], keyHint: "C major", tempoHint: null },
      { instrumentId: "piano", type: "exercise", title: "Contrary Motion Scales", prompt: "Play C major scale in contrary motion, two octaves, hands together. Then try G major.", durationMinutes: 6, difficulty: "intermediate", focusAreas: ["technique", "independence"], keyHint: "C/G major", tempoHint: 80 },
      { instrumentId: "piano", type: "improv", title: "Left-Hand Ostinato", prompt: "Establish a 4-note left-hand ostinato in D minor. Improvise a melody that interacts with — but doesn't double — the ostinato.", durationMinutes: 8, difficulty: "intermediate", focusAreas: ["independence", "groove"], keyHint: "D minor", tempoHint: 90 },
      { instrumentId: "piano", type: "exercise", title: "Quartal Voicings Walk", prompt: "Build stacked-fourths voicings on each scale degree of C major and walk them up and down the keyboard.", durationMinutes: 7, difficulty: "advanced", focusAreas: ["modern voicings"], keyHint: "C major", tempoHint: null },

      // Banjo
      { instrumentId: "banjo", type: "exercise", title: "Forward Roll Drill", prompt: "Practice the forward roll (T-I-M-T-I-M-T-I) on an open G chord. Aim for clean, even attacks at a steady tempo.", durationMinutes: 5, difficulty: "beginner", focusAreas: ["right hand", "rolls"], keyHint: "G", tempoHint: 90 },
      { instrumentId: "banjo", type: "improv", title: "Open G Improv", prompt: "Over a G drone, improvise melodic phrases using the G major scale, leaning on chord tones at phrase ends.", durationMinutes: 7, difficulty: "intermediate", focusAreas: ["melodic", "scale"], keyHint: "G major", tempoHint: 100 },
      { instrumentId: "banjo", type: "exercise", title: "Forward-Reverse Roll Switch", prompt: "Alternate four bars of forward roll with four bars of reverse roll over G - C - D - G. Keep the transition seamless.", durationMinutes: 8, difficulty: "intermediate", focusAreas: ["rolls", "transitions"], keyHint: "G", tempoHint: 100 },
      { instrumentId: "banjo", type: "improv", title: "Cripple Creek Variations", prompt: "Play the Cripple Creek A-part as written, then create three melodic variations using passing tones and slides.", durationMinutes: 10, difficulty: "intermediate", focusAreas: ["variation", "ornamentation"], keyHint: "A", tempoHint: 110 },
      { instrumentId: "banjo", type: "exercise", title: "Hammer-On & Pull-Off Combos", prompt: "On the third string, alternate hammer-on (2→3) and pull-off (3→2) patterns. Add to a forward roll.", durationMinutes: 6, difficulty: "intermediate", focusAreas: ["left hand", "ornaments"], keyHint: "G", tempoHint: 90 },
      { instrumentId: "banjo", type: "improv", title: "Modal Drone Exploration", prompt: "Tune to open G and improvise in G Mixolydian. Let the drone strings ring through every phrase.", durationMinutes: 7, difficulty: "advanced", focusAreas: ["modal", "drones"], keyHint: "G Mixolydian", tempoHint: 85 },

      // Melody/Melodic Harmony
      { instrumentId: "melody", type: "exercise", title: "Sing What You Play", prompt: "Pick any short melodic phrase. Sing it, then play it on your instrument. Repeat ten times, varying the phrase slightly each time.", durationMinutes: 5, difficulty: "beginner", focusAreas: ["ear training", "melody"], keyHint: null, tempoHint: null },
      { instrumentId: "melody", type: "improv", title: "Coltrane Changes Sketch", prompt: "Sketch a melody over Bmaj7 - D7 - Gmaj7 - Bb7 - Ebmaj7. Use guide tones (3rds and 7ths) to navigate the key shifts.", durationMinutes: 10, difficulty: "advanced", focusAreas: ["guide tones", "reharmonization"], keyHint: "B/G/Eb", tempoHint: 80 },
      { instrumentId: "melody", type: "exercise", title: "Motif Development", prompt: "Compose a 4-note motif. Develop it five ways: transposition, inversion, retrograde, augmentation, fragmentation.", durationMinutes: 10, difficulty: "intermediate", focusAreas: ["composition", "motif"], keyHint: null, tempoHint: null },
      { instrumentId: "melody", type: "improv", title: "Sectional Contrast", prompt: "Write a 16-bar A section (calm, stepwise) and a 16-bar B section (active, leaping). Play them back-to-back.", durationMinutes: 12, difficulty: "intermediate", focusAreas: ["form", "contrast"], keyHint: "C major", tempoHint: 90 },
      { instrumentId: "melody", type: "exercise", title: "Voice Leading Chorale", prompt: "Harmonize a simple soprano line in four-part chorale style. Keep voice leading smooth — no leaps over a fifth.", durationMinutes: 10, difficulty: "advanced", focusAreas: ["voice leading", "harmony"], keyHint: "G major", tempoHint: null },
    ];
    for (const c of seed) {
      const id = randomUUID();
      this.dailyChallenges.set(id, {
        id,
        instrumentId: c.instrumentId,
        type: c.type,
        title: c.title,
        prompt: c.prompt,
        durationMinutes: c.durationMinutes,
        difficulty: c.difficulty,
        focusAreas: c.focusAreas ?? null,
        keyHint: c.keyHint ?? null,
        tempoHint: c.tempoHint ?? null,
      });
    }
  }

  private dateSeed(date: string): number {
    let hash = 0;
    for (let i = 0; i < date.length; i++) {
      hash = ((hash << 5) - hash) + date.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  }

  async getDailyChallenges(instrumentId?: string): Promise<DailyChallenge[]> {
    const all = Array.from(this.dailyChallenges.values());
    return instrumentId ? all.filter(c => c.instrumentId === instrumentId) : all;
  }

  async getDailyChallenge(id: string): Promise<DailyChallenge | undefined> {
    return this.dailyChallenges.get(id);
  }

  async createDailyChallenge(challenge: InsertDailyChallenge): Promise<DailyChallenge> {
    const id = randomUUID();
    const created: DailyChallenge = {
      id,
      instrumentId: challenge.instrumentId,
      type: challenge.type,
      title: challenge.title,
      prompt: challenge.prompt,
      durationMinutes: challenge.durationMinutes,
      difficulty: challenge.difficulty,
      focusAreas: challenge.focusAreas ?? null,
      keyHint: challenge.keyHint ?? null,
      tempoHint: challenge.tempoHint ?? null,
    };
    this.dailyChallenges.set(id, created);
    return created;
  }

  async getTodaysChallenges(date: string): Promise<DailyChallenge[]> {
    const seed = this.dateSeed(date);
    const instrumentIds = ["guitar", "piano", "banjo", "melody"];
    const result: DailyChallenge[] = [];
    for (let i = 0; i < instrumentIds.length; i++) {
      const pool = await this.getDailyChallenges(instrumentIds[i]);
      if (pool.length === 0) continue;
      const sorted = pool.slice().sort((a, b) => a.id.localeCompare(b.id));
      const idx = (seed + i * 31) % sorted.length;
      result.push(sorted[idx]);
    }
    return result;
  }

  async getChallengeCompletion(userId: string, challengeId: string, date: string): Promise<ChallengeCompletion | undefined> {
    return Array.from(this.challengeCompletions.values()).find(
      c => c.userId === userId && c.challengeId === challengeId && c.date === date
    );
  }

  async createChallengeCompletion(completion: InsertChallengeCompletion): Promise<ChallengeCompletion> {
    const id = randomUUID();
    const created: ChallengeCompletion = {
      id,
      userId: completion.userId,
      challengeId: completion.challengeId,
      date: completion.date,
      notes: completion.notes ?? null,
      completedAt: new Date(),
    };
    this.challengeCompletions.set(id, created);
    return created;
  }

  async getChallengeCompletionsForUser(userId: string): Promise<ChallengeCompletion[]> {
    return Array.from(this.challengeCompletions.values()).filter(c => c.userId === userId);
  }

  async getWeeklyAssignments(userId: string, startDate: string): Promise<DailyAssignment[]> {
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(start.getDate() + 7);
    
    return Array.from(this.dailyAssignments.values()).filter(assignment => {
      const assignmentDate = new Date(assignment.date);
      return assignment.userId === userId && 
             assignmentDate >= start && 
             assignmentDate < end;
    }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }
}

export const storage = new MemStorage();
