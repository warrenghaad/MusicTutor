import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Play, Music, Guitar, Piano } from "lucide-react";

// Data parsed from the attached file
const emotionalProgressions = [
  {
    id: "mysterious-lush",
    chords: ["C", "Dbmaj7", "F"],
    key: "C",
    emotionalCharacter: "Mysterious, lush, and slightly surreal",
    therapeuticUse: "Great for intros or outros, setting a dreamy mood",
    famousExample: "Clair de Lune (Debussy) - dreamy, impressionistic sound",
    category: "mysterious" as const,
    guitarVoicings: ["x32010", "x43111", "133211"],
    pianoVoicings: ["C-E-G", "Db-F-Ab-C", "F-A-C"]
  },
  {
    id: "dramatic-yearning",
    chords: ["C", "Am", "Ab", "G"],
    key: "C",
    emotionalCharacter: "Dramatic, yearning, with a sense of resolution",
    therapeuticUse: "Use in ballads or cinematic moments",
    famousExample: "My Way (Frank Sinatra) - dramatic and nostalgic",
    category: "dramatic" as const,
    guitarVoicings: ["x32010", "x02210", "466544", "320003"],
    pianoVoicings: ["C-E-G", "A-C-E", "Ab-C-Eb", "G-B-D"]
  },
  {
    id: "nostalgic-bittersweet",
    chords: ["C", "Bb", "F", "Ab"],
    key: "C",
    emotionalCharacter: "Nostalgic, bittersweet, with a sense of finality",
    therapeuticUse: "Perfect for a reflective middle section or ending",
    famousExample: "Space Oddity (David Bowie) - bittersweet and reflective",
    category: "nostalgic" as const,
    guitarVoicings: ["x32010", "x13331", "133211", "466544"],
    pianoVoicings: ["C-E-G", "Bb-D-F", "F-A-C", "Ab-C-Eb"]
  },
  {
    id: "sorrowful-hope",
    chords: ["G#m", "Emaj7", "C#m7", "D#7"],
    key: "G# Minor",
    emotionalCharacter: "Deeply sorrowful, with a glimmer of false hope",
    therapeuticUse: "For processing grief and finding moments of light in darkness",
    famousExample: "Adagio for Strings (Samuel Barber) - heart-wrenching and mournful",
    category: "sorrowful" as const,
    guitarVoicings: ["466444", "021100", "x46454", "x68686"],
    pianoVoicings: ["G#-B-D#", "E-G#-B-D#", "C#-E-G#-B", "D#-F#-A#-C#"]
  },
  {
    id: "triumphant-epic",
    chords: ["C", "Eb", "Ab", "Bb"],
    key: "C",
    emotionalCharacter: "Epic, triumphant, with a soaring quality",
    therapeuticUse: "Use in climactic moments or to build confidence and strength",
    famousExample: "Across the Stars (Star Wars) - sweeping and majestic",
    category: "triumphant" as const,
    guitarVoicings: ["x32010", "x68886", "466544", "x13331"],
    pianoVoicings: ["C-E-G", "Eb-G-Bb", "Ab-C-Eb", "Bb-D-F"]
  },
  {
    id: "uplifting-heroic",
    chords: ["Ab", "Bb", "C"],
    key: "C",
    emotionalCharacter: "Heroic, ascending, with a sense of triumph",
    therapeuticUse: "Great for building up motivation and overcoming challenges",
    famousExample: "Man of Steel Theme (Hans Zimmer) - heroic and triumphant",
    category: "uplifting" as const,
    guitarVoicings: ["466544", "x13331", "x32010"],
    pianoVoicings: ["Ab-C-Eb", "Bb-D-F", "C-E-G"]
  }
];

const categories = {
  mysterious: { color: "text-purple-600", bg: "bg-purple-50 dark:bg-purple-950/20" },
  dramatic: { color: "text-red-600", bg: "bg-red-50 dark:bg-red-950/20" },
  nostalgic: { color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-950/20" },
  sorrowful: { color: "text-gray-600", bg: "bg-gray-50 dark:bg-gray-950/20" },
  triumphant: { color: "text-orange-600", bg: "bg-orange-50 dark:bg-orange-950/20" },
  uplifting: { color: "text-green-600", bg: "bg-green-50 dark:bg-green-950/20" }
};

export default function EmotionalProgressions() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProgression, setSelectedProgression] = useState<string | null>(null);

  const filteredProgressions = selectedCategory 
    ? emotionalProgressions.filter(p => p.category === selectedCategory)
    : emotionalProgressions;

  const selectedProg = selectedProgression 
    ? emotionalProgressions.find(p => p.id === selectedProgression)
    : null;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Heart className="w-6 h-6 text-primary" />
            <span>Emotional Chord Progressions</span>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Explore chord progressions organized by their emotional character and therapeutic applications
          </p>
        </CardHeader>
        <CardContent>
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            <Button 
              variant={selectedCategory === null ? "default" : "outline"} 
              size="sm"
              onClick={() => setSelectedCategory(null)}
              data-testid="button-all-categories"
            >
              All
            </Button>
            {Object.entries(categories).map(([category, style]) => (
              <Button 
                key={category}
                variant={selectedCategory === category ? "default" : "outline"} 
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "" : style.color}
                data-testid={`button-category-${category}`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Button>
            ))}
          </div>

          {/* Progressions Grid */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {filteredProgressions.map((progression) => {
              const style = categories[progression.category];
              return (
                <Card 
                  key={progression.id} 
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedProgression === progression.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedProgression(
                    selectedProgression === progression.id ? null : progression.id
                  )}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className={`px-2 py-1 rounded-full text-xs ${style.bg} ${style.color}`}>
                        {progression.category}
                      </div>
                      <Button size="sm" variant="ghost" data-testid={`button-play-${progression.id}`}>
                        <Play className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <div className="font-mono text-sm font-semibold">
                        {progression.chords.join(" - ")}
                      </div>
                      <div className="text-sm font-medium text-foreground">
                        {progression.emotionalCharacter}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {progression.therapeuticUse}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Selected Progression Details */}
          {selectedProg && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">
                  {selectedProg.chords.join(" - ")} in {selectedProg.key}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Emotional Character</h4>
                  <p className="text-muted-foreground">{selectedProg.emotionalCharacter}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Therapeutic Application</h4>
                  <p className="text-muted-foreground">{selectedProg.therapeuticUse}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Famous Example</h4>
                  <p className="text-muted-foreground italic">{selectedProg.famousExample}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center">
                      <Guitar className="w-4 h-4 mr-1" />
                      Guitar Voicings
                    </h4>
                    <div className="space-y-1">
                      {selectedProg.guitarVoicings.map((voicing, index) => (
                        <div key={index} className="font-mono text-sm bg-muted p-2 rounded">
                          {selectedProg.chords[index]}: {voicing}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center">
                      <Piano className="w-4 h-4 mr-1" />
                      Piano Voicings
                    </h4>
                    <div className="space-y-1">
                      {selectedProg.pianoVoicings.map((voicing, index) => (
                        <div key={index} className="font-mono text-sm bg-muted p-2 rounded">
                          {selectedProg.chords[index]}: {voicing}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button className="flex items-center space-x-2" data-testid={`button-practice-${selectedProg.id}`}>
                    <Music className="w-4 h-4" />
                    <span>Practice This Progression</span>
                  </Button>
                  <Button variant="outline" data-testid={`button-save-${selectedProg.id}`}>
                    Save to My Collection
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
}