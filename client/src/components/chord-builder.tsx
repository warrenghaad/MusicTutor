import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Loader2 } from "lucide-react";
import { NOTES, CHORD_QUALITIES } from "@/lib/music-theory";
import { audioEngine } from "@/utils/audioEngine";
import type { Chord } from "@shared/schema";

export default function ChordBuilder() {
  const [selectedRoot, setSelectedRoot] = useState("C");
  const [selectedQuality, setSelectedQuality] = useState("major");

  const { data: chords, isLoading, error } = useQuery<Chord[]>({
    queryKey: ["/api/chords"],
  });

  const currentChord = chords?.find(
    chord => chord.root === selectedRoot && chord.quality === selectedQuality
  );

  const getChordColor = (note: string, index: number) => {
    const colors = [
      "bg-primary text-primary-foreground",
      "bg-accent text-accent-foreground", 
      "bg-chart-2 text-white"
    ];
    return colors[index] || "bg-muted text-foreground";
  };

  const getIntervalName = (index: number) => {
    const intervals = ["Root", "Major 3rd", "Perfect 5th", "7th", "9th"];
    return intervals[index] || `${index + 1}th`;
  };

  const handlePlayChord = async (chordName: string) => {
    try {
      await audioEngine.playChord(chordName, '2n');
    } catch (error) {
      console.error('Chord playback error:', error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Interactive Chord Builder</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin mr-2" />
            <span className="text-muted-foreground">Loading chords...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
            <p className="text-destructive text-sm">
              Failed to load chord data. Please try again later.
            </p>
          </div>
        )}

        {/* Main Content */}
        {!isLoading && !error && (
          <>
        {/* Root Note Selection */}
        <div>
          <label className="text-sm font-medium text-foreground mb-3 block">Select Root Note</label>
          <div className="flex flex-wrap gap-2">
            {NOTES.map((note) => (
              <Button
                key={note}
                className={`chord-button w-12 h-12 font-mono text-sm ${
                  selectedRoot === note 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
                onClick={() => setSelectedRoot(note)}
                data-testid={`button-root-${note}`}
              >
                {note}
              </Button>
            ))}
          </div>
        </div>

        {/* Chord Quality Selection */}
        <div>
          <label className="text-sm font-medium text-foreground mb-3 block">Chord Quality</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {CHORD_QUALITIES.map((quality) => (
              <Button
                key={quality.value}
                className={`p-3 font-medium ${
                  selectedQuality === quality.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
                onClick={() => setSelectedQuality(quality.value)}
                data-testid={`button-quality-${quality.value}`}
              >
                {quality.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Chord Result Display */}
        {currentChord && (
          <div className="bg-muted rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground" data-testid="text-current-chord">
                {currentChord.name}
              </h3>
              <Button 
                className="flex items-center space-x-2" 
                onClick={() => handlePlayChord(currentChord.name)}
                data-testid="button-play-chord"
              >
                <Play className="w-4 h-4" />
                <span>Play</span>
              </Button>
            </div>
            
            {/* Chord Notes Display */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              {currentChord.notes.slice(0, 3).map((note, index) => (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 ${getChordColor(note, index)}`}>
                    <span className="font-bold text-lg" data-testid={`text-chord-note-${index}`}>
                      {note}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{getIntervalName(index)}</p>
                </div>
              ))}
            </div>

            {/* Guitar Fingering */}
            {currentChord.fingerings && (currentChord.fingerings as any).guitar && (
              <div className="bg-background rounded-lg p-4">
                <p className="text-sm font-medium text-foreground mb-2">Guitar Fingering:</p>
                <div className="flex items-center space-x-4">
                  <span className="font-mono text-sm bg-muted px-3 py-1 rounded" data-testid="text-guitar-fingering">
                    {(currentChord.fingerings as any).guitar.frets}
                  </span>
                  <Button variant="ghost" className="text-primary hover:text-primary/80 text-sm" data-testid="button-show-fretboard">
                    <span>View on Fretboard</span>
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
