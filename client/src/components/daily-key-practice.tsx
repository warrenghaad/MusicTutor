import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Music, RotateCcw, Play, ArrowRight } from "lucide-react";

// Key progression system: G, A, then flats, then sharps
const keyProgression = [
  "G", "A", // Start with G and A
  "F", "Bb", "Eb", "Ab", "Db", "Gb", // Flats
  "D", "E", "B", "F#", "C#" // Sharps
];

// Classical motifs and concepts for each key
const keyMotifs = {
  "G": {
    key: "G Major",
    mode: "Ionian",
    classicalMotifs: [
      {
        name: "Bach's Prelude in G",
        progression: ["G", "Am", "Bm", "C", "D", "Em", "F#dim", "G"],
        concept: "Circle of Fifths Movement",
        description: "Classic I-ii-iii-IV-V-vi-vii°-I progression",
        composers: ["Bach", "Mozart"],
        period: "Baroque/Classical"
      },
      {
        name: "Pachelbel's Canon Pattern",
        progression: ["G", "D", "Em", "C", "G", "D", "C", "G"],
        concept: "Descending Bass Line",
        description: "The most famous chord progression in classical music",
        composers: ["Pachelbel", "Vivaldi"],
        period: "Baroque"
      },
      {
        name: "Mozart's Sonata K.545",
        progression: ["G", "D7", "G", "C", "G", "D", "G"],
        concept: "Classical Cadential Motion",
        description: "Perfect authentic cadences with dominant preparation",
        composers: ["Mozart", "Clementi"],
        period: "Classical"
      }
    ],
    scales: ["G Major", "G Mixolydian", "E minor (relative)"],
    fingeringTips: {
      guitar: "Open G chord as home base, focus on G major scale positions",
      piano: "One sharp (F#), natural hand position in G major",
      banjo: "G tuning is standard - perfect for this key"
    }
  },
  "A": {
    key: "A Major",
    mode: "Ionian", 
    classicalMotifs: [
      {
        name: "Mozart's Sonata K.331",
        progression: ["A", "E", "F#m", "D", "A", "E", "A"],
        concept: "Classical Theme and Variations",
        description: "Elegant melodic motion with clear tonal centers",
        composers: ["Mozart", "Haydn"],
        period: "Classical"
      },
      {
        name: "Chopin's Nocturne Op.9 No.2",
        progression: ["A", "F#m", "Bm", "E", "A"],
        concept: "Romantic Harmonic Color",
        description: "Expressive chord progressions with chromatic voice leading",
        composers: ["Chopin", "Schumann"],
        period: "Romantic"
      }
    ],
    scales: ["A Major", "A Mixolydian", "F# minor (relative)"],
    fingeringTips: {
      guitar: "Barre chord shapes, A major scale across the fretboard",
      piano: "Three sharps (F#, C#, G#), comfortable for melodic passages",
      banjo: "Capo 2nd fret from G tuning for easier A major"
    }
  },
  "F": {
    key: "F Major",
    mode: "Ionian",
    classicalMotifs: [
      {
        name: "Beethoven's Pastoral Symphony",
        progression: ["F", "Bb", "C", "F", "Dm", "Gm", "C", "F"],
        concept: "Pastoral/Bucolic Character",
        description: "Gentle, flowing progressions evoking nature",
        composers: ["Beethoven", "Schubert"],
        period: "Classical/Romantic"
      },
      {
        name: "Bach's Invention No.8",
        progression: ["F", "C", "Dm", "Am", "Bb", "F", "C", "F"],
        concept: "Contrapuntal Motion",
        description: "Independent voice leading in two-part counterpoint",
        composers: ["Bach", "Handel"],
        period: "Baroque"
      }
    ],
    scales: ["F Major", "F Lydian", "D minor (relative)"],
    fingeringTips: {
      guitar: "F barre chord, focus on clean barre technique",
      piano: "One flat (Bb), thumb on F, smooth scale motion",
      banjo: "Capo 5th fret or alternative tuning"
    }
  }
  // More keys would be added here...
};

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function getTodaysKey(): string {
  const dayOfYear = getDayOfYear();
  const keyIndex = dayOfYear % keyProgression.length;
  return keyProgression[keyIndex];
}

export default function DailyKeyPractice() {
  const [todaysKey, setTodaysKey] = useState(getTodaysKey());
  const [selectedMotif, setSelectedMotif] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const keyData = keyMotifs[todaysKey as keyof typeof keyMotifs];

  useEffect(() => {
    // Update key at midnight or when component mounts
    setTodaysKey(getTodaysKey());
  }, []);

  if (!keyData) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">
            Key data for {todaysKey} is being prepared...
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Today's Key Header */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Calendar className="w-6 h-6 text-primary" />
              <span>Today's Key: {keyData.key}</span>
            </div>
            <Badge variant="outline" className="text-lg px-3 py-1">
              {todaysKey}
            </Badge>
          </CardTitle>
          <p className="text-muted-foreground">
            Focus your practice in {keyData.key} today. Tomorrow: {keyProgression[(keyProgression.indexOf(todaysKey) + 1) % keyProgression.length]}
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Scales to Practice</h4>
              <div className="space-y-1">
                {keyData.scales.map((scale, index) => (
                  <div key={index} className="text-sm bg-muted p-2 rounded">
                    {scale}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Guitar</h4>
              <p className="text-sm text-muted-foreground">
                {keyData.fingeringTips.guitar}
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Piano</h4>
              <p className="text-sm text-muted-foreground">
                {keyData.fingeringTips.piano}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Classical Motifs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Music className="w-6 h-6 text-primary" />
            <span>Classical Motifs in {keyData.key}</span>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Warm up with these classical chord progressions and concepts
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {keyData.classicalMotifs.map((motif, index) => (
              <Card 
                key={index}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedMotif === index ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedMotif(selectedMotif === index ? null : index)}
              >
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{motif.name}</h4>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{motif.period}</Badge>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsPlaying(!isPlaying);
                          }}
                        >
                          {isPlaying ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="font-medium text-primary">{motif.concept}</span>
                    </div>
                    
                    {/* Chord Progression */}
                    <div className="flex flex-wrap items-center gap-2">
                      {motif.progression.map((chord, chordIndex) => (
                        <div key={chordIndex} className="flex items-center">
                          <span className="font-mono bg-muted px-3 py-1 rounded text-sm">
                            {chord}
                          </span>
                          {chordIndex < motif.progression.length - 1 && (
                            <ArrowRight className="w-3 h-3 text-muted-foreground mx-1" />
                          )}
                        </div>
                      ))}
                    </div>
                    
                    <p className="text-sm text-muted-foreground italic">
                      "{motif.description}"
                    </p>
                    
                    {selectedMotif === index && (
                      <div className="mt-4 pt-4 border-t space-y-3">
                        <div>
                          <h5 className="font-medium mb-2">Famous Composers</h5>
                          <div className="flex flex-wrap gap-2">
                            {motif.composers.map((composer, cIndex) => (
                              <Badge key={cIndex} variant="secondary">
                                {composer}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button size="sm" data-testid={`button-practice-motif-${index}`}>
                            Practice This Motif
                          </Button>
                          <Button size="sm" variant="outline" data-testid={`button-variations-${index}`}>
                            Explore Variations
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Progression Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Keys</CardTitle>
          <p className="text-sm text-muted-foreground">
            Your daily key progression through the musical spectrum
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {keyProgression.map((key, index) => {
              const currentIndex = keyProgression.indexOf(todaysKey);
              const isToday = index === currentIndex;
              const isTomorrow = index === (currentIndex + 1) % keyProgression.length;
              const isPast = index < currentIndex;
              
              return (
                <Badge 
                  key={key}
                  variant={isToday ? "default" : isTomorrow ? "secondary" : "outline"}
                  className={`${isPast ? 'opacity-50' : ''} ${isToday ? 'ring-2 ring-primary' : ''}`}
                >
                  {key}
                  {isToday && " (Today)"}
                  {isTomorrow && " (Tomorrow)"}
                </Badge>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}