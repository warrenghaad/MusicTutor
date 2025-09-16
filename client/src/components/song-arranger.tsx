import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Plus, RotateCcw, Music, Lightbulb, ArrowRight } from "lucide-react";
import { audioEngine } from "@/utils/audioEngine";
import type { Chord, Song } from "@shared/schema";

interface ChordProgression {
  id: string;
  chord: string;
  measure: number;
  beat: number;
  banjoFingering?: string;
  voiceLeading?: string;
}

interface BanjoRollPattern {
  name: string;
  pattern: string;
  description: string;
  goodFor: string[];
}

const BANJO_ROLLS: BanjoRollPattern[] = [
  {
    name: "Forward Roll",
    pattern: "T-I-M-T-I-M-T-I",
    description: "Classic bluegrass roll, smooth and flowing",
    goodFor: ["major chords", "gentle passages", "verse sections"]
  },
  {
    name: "Backward Roll", 
    pattern: "T-M-I-T-M-I-T-M",
    description: "Darker, more introspective feel",
    goodFor: ["minor chords", "sad passages", "bridge sections"]
  },
  {
    name: "Pinch Roll",
    pattern: "T+M-I-T-M-I-T+M",
    description: "Pinched notes create harmonic emphasis",
    goodFor: ["chord changes", "harmonic highlights", "transitions"]
  }
];

const ACROSS_THE_UNIVERSE_CHORDS = [
  { chord: "D", measure: 1, roman: "I" },
  { chord: "Bm", measure: 2, roman: "vi" },
  { chord: "F#m", measure: 3, roman: "iii" }, 
  { chord: "Em", measure: 4, roman: "ii" },
  { chord: "A", measure: 5, roman: "V" },
  { chord: "A7", measure: 6, roman: "V7" },
  { chord: "D", measure: 7, roman: "I" },
  { chord: "G", measure: 8, roman: "IV" }
];

export default function SongArranger() {
  const [selectedSong, setSelectedSong] = useState("across-the-universe");
  const [progression, setProgression] = useState<ChordProgression[]>([]);
  const [currentMeasure, setCurrentMeasure] = useState(1);
  const [selectedRoll, setSelectedRoll] = useState("forward");
  const [analysisMode, setAnalysisMode] = useState<"harmonic" | "voice-leading" | "banjo-specific">("harmonic");

  const { data: chords } = useQuery<Chord[]>({
    queryKey: ["/api/chords"],
  });

  const { data: songs } = useQuery<Song[]>({
    queryKey: ["/api/songs"],
  });

  const handlePlayChord = async (chordName: string) => {
    try {
      await audioEngine.playChord(chordName, '2n');
    } catch (error) {
      console.error('Chord playback error:', error);
    }
  };

  const handlePlayProgression = async () => {
    if (progression.length === 0) return;
    try {
      const chordNames = progression.map(p => p.chord);
      await audioEngine.playProgression(chordNames, 100, '1n');
    } catch (error) {
      console.error('Progression playback error:', error);
    }
  };

  const addChordToProgression = (chordName: string) => {
    const newChord: ChordProgression = {
      id: `${Date.now()}`,
      chord: chordName,
      measure: currentMeasure,
      beat: 1,
      banjoFingering: getBanjoFingering(chordName),
    };
    setProgression([...progression, newChord]);
    setCurrentMeasure(currentMeasure + 1);
  };

  const loadAcrossTheUniverse = () => {
    const acrossProgression: ChordProgression[] = ACROSS_THE_UNIVERSE_CHORDS.map((chord, index) => ({
      id: `atu-${index}`,
      chord: chord.chord,
      measure: chord.measure,
      beat: 1,
      banjoFingering: getBanjoFingering(chord.chord),
    }));
    setProgression(acrossProgression);
    setCurrentMeasure(9);
  };

  const getBanjoFingering = (chordName: string): string => {
    // 5-string banjo fingerings in gDGBD tuning (5th-4th-3rd-2nd-1st)
    const banjoFingerings: Record<string, string> = {
      "D": "0-0-0-2-0",    // Open D chord
      "G": "0-0-0-0-0",    // Open G chord (natural for gDGBD)
      "A": "0-2-2-2-0",    // A major
      "Bm": "0-4-0-2-0",   // B minor
      "Em": "0-2-0-0-0",   // E minor
      "F#m": "0-4-1-2-0",  // F# minor
      "A7": "0-2-0-2-0",   // A dominant 7th
      "D7": "0-0-0-2-1",   // D dominant 7th
      "C": "0-1-0-2-0",    // C major
      "Am": "0-2-2-1-0",   // A minor
      "F": "0-3-2-1-0"     // F major
    };
    return banjoFingerings[chordName] || "0-x-x-x-0";
  };

  const getVoiceLeadingAnalysis = (fromChord: string, toChord: string): string => {
    const movements: Record<string, Record<string, string>> = {
      "D": {
        "Bm": "Common tone: D. F# stays, A moves down to B (stepwise)",
        "G": "Common tone: D and G. F# moves up to G (step), smooth voice leading",
        "A": "Common tone: A and D. F# moves up to A (major 3rd)",
        "Em": "Common tone: none. D to E (step), F# to G (step), A to B (step)",
        "A7": "Common tone: A and D. F# stays, adds G for 7th"
      },
      "Bm": {
        "F#m": "Common tone: F#. B moves to F# (5th down), D moves to C# (half-step down)",
        "Em": "Common tone: B→E (5th relationship). D to E (step), F# to G (step)",
        "G": "Common tone: D→G. B to G (minor 6th down), F# to G (half-step up)",
        "A": "Common tone: none. B to A (step down), D to A (5th up), F# to C# (5th down)"
      },
      "F#m": {
        "Em": "Common tone: none. F# to E (step down), A to G (step down), C# to B (step down)",
        "D": "Common tone: A→D. F# stays, C# to D (half-step up)",
        "Bm": "Common tone: F#. A to B (step up), C# to D (half-step up)"
      },
      "Em": {
        "A": "Common tone: E→A (4th up). G to A (step up), B stays as A chord tone",
        "A7": "Common tone: E→A, G stays as 7th. B to C# (step up)",
        "D": "Common tone: none. E to D (step down), G to F# (half-step down), B to A (step down)",
        "G": "Common tone: G and B. E to D (step down) - smooth resolution"
      },
      "A": {
        "A7": "Same root. Adds G for dominant 7th flavor",
        "D": "Common tone: A and D. C# to D (half-step up), E to F# (step up)",
        "Bm": "Common tone: none. A to B (step up), C# to D (half-step up), E to F# (step up)",
        "G": "Common tone: none. A to G (step down), C# to D (half-step up), E stays"
      },
      "A7": {
        "D": "Perfect V7→I resolution. C# to D (leading tone), G to F# (step down)",
        "G": "Common tone: G. A to G (step down), C# to D (half-step up)",
        "Bm": "Common tone: none. A to B (step up), C# to D (half-step up)"
      },
      "G": {
        "D": "Common tone: D and G. B to A (step down) - classic IV→I",
        "Em": "Common tone: G and B. D to E (step up)",
        "A": "Common tone: none. G to A (step up), B to C# (step up), D stays",
        "C": "Common tone: G. D to C (step down), B stays as chord tone"
      }
    };
    return movements[fromChord]?.[toChord] || "Smooth voice leading - analyze common tones and stepwise motion";
  };

  const getRollSuggestion = (chordName: string): BanjoRollPattern => {
    if (chordName.includes("m")) {
      return BANJO_ROLLS.find(r => r.name === "Backward Roll") || BANJO_ROLLS[0];
    }
    if (chordName.includes("7")) {
      return BANJO_ROLLS.find(r => r.name === "Pinch Roll") || BANJO_ROLLS[0];
    }
    return BANJO_ROLLS[0]; // Default to Forward Roll
  };

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Music className="w-5 h-5 text-primary" />
          <span>Song Arranger - Banjo Focus</span>
        </CardTitle>
        <div className="flex items-center space-x-4">
          <Button
            onClick={loadAcrossTheUniverse}
            variant="outline"
            className="flex items-center space-x-2"
            data-testid="button-load-across-universe"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Load "Across the Universe"</span>
          </Button>
          <Button
            onClick={handlePlayProgression}
            disabled={progression.length === 0}
            className="flex items-center space-x-2"
            data-testid="button-play-progression"
          >
            <Play className="w-4 h-4" />
            <span>Play Progression</span>
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="progression" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="progression">Chord Progression</TabsTrigger>
            <TabsTrigger value="analysis">Harmonic Analysis</TabsTrigger>
            <TabsTrigger value="banjo">Banjo Techniques</TabsTrigger>
          </TabsList>

          <TabsContent value="progression" className="space-y-6">
            {/* Quick Chord Selector */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Build Your Progression</h3>
              <div className="grid grid-cols-8 gap-2">
                {["D", "G", "A", "Bm", "Em", "F#m", "A7", "D7"].map((chord) => (
                  <Button
                    key={chord}
                    variant="outline"
                    onClick={() => addChordToProgression(chord)}
                    className="h-12 font-mono"
                    data-testid={`button-add-${chord}`}
                  >
                    {chord}
                  </Button>
                ))}
              </div>
            </div>

            {/* Current Progression Display */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Current Progression</h3>
              {progression.length > 0 ? (
                <div className="grid gap-4">
                  {progression.map((chord, index) => (
                    <div
                      key={chord.id}
                      className="flex items-center justify-between p-4 border rounded-lg bg-muted/50"
                    >
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-muted-foreground">M{chord.measure}</span>
                        <span className="text-2xl font-mono font-bold text-primary">
                          {chord.chord}
                        </span>
                        <span className="text-sm text-muted-foreground font-mono">
                          {chord.banjoFingering}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handlePlayChord(chord.chord)}
                          data-testid={`button-play-${chord.chord}-${index}`}
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                        {index < progression.length - 1 && (
                          <ArrowRight className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No chords added yet. Try loading "Across the Universe" or add chords manually.</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Harmonic Analysis</h3>
              <div className="grid gap-4">
                {progression.map((chord, index) => {
                  const nextChord = progression[index + 1];
                  return (
                    <div key={chord.id} className="p-4 border rounded-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-mono font-bold">{chord.chord}</span>
                        <span className="text-sm text-muted-foreground">Measure {chord.measure}</span>
                      </div>
                      {nextChord && (
                        <div className="text-sm text-muted-foreground">
                          <strong>→ {nextChord.chord}:</strong> {getVoiceLeadingAnalysis(chord.chord, nextChord.chord)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="banjo" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Banjo Roll Patterns</h3>
              
              {/* Roll Pattern Selector */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {BANJO_ROLLS.map((roll) => (
                  <Card
                    key={roll.name}
                    className={`cursor-pointer transition-colors ${
                      selectedRoll === roll.name.toLowerCase().replace(" ", "-")
                        ? "border-primary bg-primary/5"
                        : "hover:bg-muted/50"
                    }`}
                    onClick={() => setSelectedRoll(roll.name.toLowerCase().replace(" ", "-"))}
                  >
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">{roll.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="font-mono text-sm bg-muted rounded p-2">
                        {roll.pattern}
                      </div>
                      <p className="text-sm text-muted-foreground">{roll.description}</p>
                      <div className="text-xs text-muted-foreground">
                        <strong>Best for:</strong> {roll.goodFor.join(", ")}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Chord-Specific Roll Suggestions */}
              <div className="space-y-4">
                <h4 className="font-semibold flex items-center space-x-2">
                  <Lightbulb className="w-4 h-4 text-primary" />
                  <span>Smart Roll Suggestions</span>
                </h4>
                <div className="grid gap-3">
                  {progression.map((chord) => {
                    const suggestion = getRollSuggestion(chord.chord);
                    return (
                      <div key={chord.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <span className="font-mono font-bold text-lg">{chord.chord}</span>
                          <ArrowRight className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{suggestion.name}</span>
                        </div>
                        <span className="font-mono text-sm bg-muted rounded px-2 py-1">
                          {suggestion.pattern}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}