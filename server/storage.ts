import { type User, type InsertUser, type Instrument, type LessonPath, type Lesson, type Chord, type Scale, type Song, type UserProgress, type PracticeSettings, type ImprovExercise, type JazzStandard, type ClassicalPiece, type InsertLesson, type InsertChord, type InsertUserProgress, type InsertPracticeSettings, type InsertSong, type InsertImprovExercise, type InsertJazzStandard, type InsertClassicalPiece, type NasDevice, type NasMusicFile, type InsertNasDevice, type InsertNasMusicFile, type DailyAssignment, type InsertDailyAssignment } from "@shared/schema";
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
    
    this.initializeData();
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

    // Melodic Harmony paths
    const melodicHarmony: LessonPath = {
      id: "melodic-harmony",
      instrumentId: "melody",
      name: "Complex Melodic Harmony & Voice Leading",
      description: "Advanced voice leading, counterpoint, and multi-voice melodic composition for digital production",
      difficulty: "advanced",
      order: 1
    };
    this.lessonPaths.set(melodicHarmony.id, melodicHarmony);

    const melodicComposition: LessonPath = {
      id: "melodic-composition",
      instrumentId: "melody",
      name: "Advanced Melodic Composition",
      description: "Bach-style counterpoint, chromatic voice leading, and complex harmonic structures for FL Studio",
      difficulty: "advanced", 
      order: 2
    };
    this.lessonPaths.set(melodicComposition.id, melodicComposition);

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
          { song: "Across the Universe", techniques: ["Clawhammer", "Drop-thumb", "Melodic style"], midiFiles: 3 },
          { song: "All Of Me", techniques: ["Chord melody", "Arpeggios"], midiFiles: 1 },
          { song: "Georgia on My Mind", techniques: ["Jazz fingerstyle", "Melodic style"], midiFiles: 1 },
          { song: "Hotel California", techniques: ["Arpeggiated accompaniment", "Lead lines"] }
        ]
      },
      duration: 30,
      order: 1,
      prerequisites: []
    };
    this.lessons.set(banjoArrangement.id, banjoArrangement);

    // Additional Guitar Lessons for Daily Assignments
    const guitarWideVoicings: Lesson = {
      id: "guitar-wide-voicings",
      pathId: "guitar-improv",
      title: "Wide Interval Voicings",
      description: "Explore quartal harmony and drop voicings across the fretboard",
      content: {
        theory: "Wide interval voicings use fourths, fifths, and larger intervals to create open, modern harmonic textures. Drop voicings redistribute chord tones across the fretboard for richer harmonic content.",
        concepts: ["Quartal harmony", "Drop 2 voicings", "Drop 3 voicings", "Wide interval structures"],
        examples: [
          { name: "Quartal Cmaj7", voicing: "C-F-Bb-E (root-4th-b7-3rd)", frets: "8-10-8-9" },
          { name: "Drop 2 Cmaj7", voicing: "E-C-G-B (3rd-root-5th-7th)", frets: "12-8-12-12" }
        ]
      },
      duration: 20,
      order: 2,
      prerequisites: ["fretboard-exploration"]
    };
    this.lessons.set(guitarWideVoicings.id, guitarWideVoicings);

    const guitarModalImprov: Lesson = {
      id: "guitar-modal-improv",
      pathId: "guitar-improv", 
      title: "Modal Improvisation",
      description: "Explore different modes across the fretboard with focus on characteristic tones",
      content: {
        theory: "Modal improvisation focuses on the characteristic tones that distinguish each mode. Understanding these unique intervals allows for authentic modal expression.",
        concepts: ["Modal characteristic tones", "Dorian b3 and natural 6", "Mixolydian b7", "Modal interchange"],
        examples: [
          { mode: "Dorian", characteristic: "Natural 6th", example: "Am with F# creates A Dorian" },
          { mode: "Mixolydian", characteristic: "Flat 7th", example: "G major with F natural creates G Mixolydian" }
        ]
      },
      duration: 30,
      order: 3,
      prerequisites: ["fretboard-exploration"]
    };
    this.lessons.set(guitarModalImprov.id, guitarModalImprov);

    // Melodic Harmony Lessons
    const voiceLeadingMastery: Lesson = {
      id: "voice-leading-mastery",
      pathId: "melodic-harmony",
      title: "Advanced Voice Leading & Multi-Voice Composition",
      description: "Master complex voice leading principles for FL Studio and digital composition",
      content: {
        theory: "Advanced voice leading creates smooth melodic motion between harmonic changes. Understanding voice independence, parallel motion restrictions, and chromatic approach techniques enables sophisticated harmonic composition.",
        concepts: [
          "Four-part voice leading rules",
          "Chromatic voice leading", 
          "Voice independence and counterpoint",
          "Parallel motion restrictions",
          "Leading tone resolution",
          "Common tone retention",
          "Contrary motion principles",
          "FL Studio MIDI implementation"
        ],
        exercises: [
          {
            name: "Bach Chorale Style",
            description: "Write four-part harmonizations with smooth voice leading",
            progression: ["I", "vi", "IV", "V", "I"],
            techniques: ["Common tone retention", "Step-wise motion", "Contrary motion"]
          },
          {
            name: "Chromatic Voice Leading",
            description: "Use chromatic passing tones to create smooth voice leading",
            progression: ["Cmaj7", "C#dim7", "Dm7", "G7", "Cmaj7"],
            techniques: ["Chromatic approach", "Diminished passing chords", "Linear harmony"]
          },
          {
            name: "Wide Interval Voicings",
            description: "Create spacious harmonic textures with wide voice spacing",
            progression: ["Cmaj9", "Am11", "Dm9", "G13sus4", "Cmaj9"],
            techniques: ["Drop voicings", "Quartal harmony", "Upper structure triads"]
          },
          {
            name: "Neo-Riemannian Progressions",
            description: "Explore chromatic mediant relationships and transformational theory",
            progression: ["C", "Ab", "F", "Db", "C"],
            techniques: ["P, L, R transformations", "Hexatonic cycles", "Chromatic mediants"]
          }
        ],
        flStudioTips: [
          "Use Piano Roll to visualize voice leading connections",
          "Assign each voice to separate MIDI channels",
          "Use different colors for each voice in Piano Roll",
          "Export MIDI files for external notation software",
          "Use FL's Chord Pad for quick harmonic sketching"
        ]
      },
      duration: 35,
      order: 1,
      prerequisites: []
    };
    this.lessons.set(voiceLeadingMastery.id, voiceLeadingMastery);

    const counterpointComposition: Lesson = {
      id: "counterpoint-composition", 
      pathId: "melodic-composition",
      title: "Bach-Style Counterpoint for Modern Production",
      description: "Apply classical counterpoint principles to contemporary melodic composition in FL Studio",
      content: {
        theory: "Counterpoint creates independent melodic lines that combine harmonically. Bach's principles of melodic independence, rhythmic diversity, and harmonic logic apply directly to modern melodic composition and arrangement.",
        concepts: [
          "Species counterpoint fundamentals",
          "Melodic independence rules", 
          "Rhythmic displacement techniques",
          "Imitative counterpoint",
          "Invertible counterpoint",
          "Canon and fugue structures",
          "Modern harmonic applications",
          "FL Studio workflow optimization"
        ],
        exercises: [
          {
            name: "Two-Part Invention Style",
            description: "Compose Bach-style two-part inventions with motivic development",
            techniques: ["Imitation", "Sequence", "Inversion", "Augmentation"],
            structure: "Exposition - Development - Recapitulation"
          },
          {
            name: "Modern Fugue Exposition", 
            description: "Create fugue-style entrances with contemporary harmonic language",
            techniques: ["Subject and answer design", "Tonal vs real answers", "Counter-subjects"],
            harmonicLanguage: ["Extended chords", "Modal interchange", "Chromatic harmony"]
          },
          {
            name: "Polyrhythmic Counterpoint",
            description: "Layer independent rhythmic patterns while maintaining harmonic coherence",
            techniques: ["3-against-2 polyrhythm", "Displaced accents", "Metric modulation"],
            application: "Contemporary electronic music production"
          }
        ],
        flStudioWorkflow: [
          "Use Step Sequencer for polyrhythmic patterns",
          "Layer multiple instruments for voice independence", 
          "Use Channel Rack for easy voice management",
          "Apply different swing settings per voice",
          "Use FL's built-in harmony tools for analysis"
        ]
      },
      duration: 40,
      order: 1,
      prerequisites: []
    };
    this.lessons.set(counterpointComposition.id, counterpointComposition);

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

    const acrossTheUniverse: Song = {
      id: "across-the-universe",
      title: "Across the Universe",
      artist: "The Beatles",
      key: "D",
      originalKey: "D",
      tempo: 76,
      chordProgression: ["D", "Bm", "F#m", "Em", "A", "A7", "D", "Gm"],
      arrangements: {
        banjo: {
          tuning: "gDGBD",
          style: "clawhammer",
          techniques: ["drop-thumb", "forward roll", "melodic style"],
          midiFiles: [
            "/midi/Across the Universe_1757652184688.mid",
            "/midi/Across the Universe (1)_1757652184687.mid", 
            "/midi/Across-The-Universe_1757652184688.mid"
          ]
        },
        guitar: {
          capo: 0,
          style: "fingerstyle",
          techniques: ["arpeggios", "melody over bass"],
          midiFiles: [
            "/midi/Across the Universe_1757652184688.mid"
          ]
        }
      },
      genre: "psychedelic pop",
      difficulty: "intermediate",
      tags: ["meditation", "spiritual", "fingerpicking", "modal"]
    };
    this.songs.set(acrossTheUniverse.id, acrossTheUniverse);

    const allOfMe: Song = {
      id: "all-of-me",
      title: "All Of Me", 
      artist: "John Legend",
      key: "Ab",
      originalKey: "Ab",
      tempo: 120,
      chordProgression: ["Ab", "Fm", "Db", "Eb"],
      arrangements: {
        guitar: {
          capo: 1,
          style: "fingerstyle",
          techniques: ["chord melody", "bass lines"],
          midiFiles: ["/midi/All_Of_Me_guit-bass-alt_1757652184689.mid"]
        },
        banjo: {
          tuning: "gDGBD", 
          style: "fingerpicking",
          techniques: ["chord melody", "arpeggios"]
        }
      },
      genre: "contemporary",
      difficulty: "intermediate", 
      tags: ["ballad", "contemporary", "chord melody"]
    };
    this.songs.set(allOfMe.id, allOfMe);

    const georgiaOnMyMind: Song = {
      id: "georgia-on-my-mind",
      title: "Georgia on My Mind",
      artist: "Ray Charles",
      key: "F",
      originalKey: "F", 
      tempo: 70,
      chordProgression: ["F", "A7", "Dm", "Gm", "C7", "F"],
      arrangements: {
        guitar: {
          capo: 0,
          style: "jazz fingerstyle",
          techniques: ["chord melody", "walking bass"],
          midiFiles: ["/midi/Georgia_on_my_Mind_guitar_1757652184691.mid"]
        },
        banjo: {
          tuning: "gDGBD",
          style: "fingerpicking", 
          techniques: ["chord melody", "melodic style"]
        }
      },
      genre: "jazz standard",
      difficulty: "advanced",
      tags: ["jazz", "standard", "chord melody"]
    };
    this.songs.set(georgiaOnMyMind.id, georgiaOnMyMind);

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
