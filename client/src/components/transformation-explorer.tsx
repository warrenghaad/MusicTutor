import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ArrowRight, Play, RotateCcw, Waves, Music2 } from "lucide-react";

// Musical transformations with their nuanced effects
const transformations = [
  {
    id: "chromatic-descent",
    name: "Chromatic Voice Leading",
    from: { chord: "Cmaj7", notes: ["C", "E", "G", "B"] },
    to: { chord: "Am7", notes: ["A", "C", "E", "G"] },
    transformation: "B → A (chromatic descent in melody)",
    nuance: "Creates a sense of inevitability, like gravity pulling the harmony down",
    emotionalShift: "From brightness to introspection",
    techniques: ["Common tone retention", "Stepwise motion", "Voice leading"]
  },
  {
    id: "modal-interchange",
    name: "Modal Interchange",
    from: { chord: "C", notes: ["C", "E", "G"] },
    to: { chord: "Cm", notes: ["C", "Eb", "G"] },
    transformation: "E → Eb (major to minor third)",
    nuance: "A single semitone completely changes the emotional landscape",
    emotionalShift: "From hope to melancholy in one note",
    techniques: ["Borrowed chords", "Mode mixture", "Color tones"]
  },
  {
    id: "tritone-substitution",
    name: "Tritone Substitution",
    from: { chord: "G7", notes: ["G", "B", "D", "F"] },
    to: { chord: "Db7", notes: ["Db", "F", "Ab", "Cb"] },
    transformation: "G → Db, B → F (tritone relationship maintained)",
    nuance: "Surprising yet inevitable - the ear accepts the deception",
    emotionalShift: "From conventional resolution to sophisticated surprise",
    techniques: ["Tritone substitution", "Jazz harmony", "Chromatic motion"]
  },
  {
    id: "suspended-resolution",
    name: "Suspended Resolution",
    from: { chord: "Csus4", notes: ["C", "F", "G"] },
    to: { chord: "C", notes: ["C", "E", "G"] },
    transformation: "F → E (suspension resolves down)",
    nuance: "Tension seeking release - the musical equivalent of a held breath",
    emotionalShift: "From yearning to satisfaction",
    techniques: ["Suspension", "Resolution", "Non-chord tones"]
  },
  {
    id: "enharmonic-modulation",
    name: "Enharmonic Pivot",
    from: { chord: "Bb7", notes: ["Bb", "D", "F", "Ab"] },
    to: { chord: "A#dim7", notes: ["A#", "C#", "E", "G"] },
    transformation: "Same note, different context - Bb becomes A#",
    nuance: "Musical sleight of hand - changing meaning without changing sound",
    emotionalShift: "From grounded to floating, reality becomes fluid",
    techniques: ["Enharmonic equivalents", "Diminished seventh chords", "Modulation"]
  },
  {
    id: "deceptive-resolution",
    name: "Deceptive Cadence",
    from: { chord: "G7", notes: ["G", "B", "D", "F"] },
    to: { chord: "Am", notes: ["A", "C", "E"] },
    transformation: "Expected C major, arrives at A minor instead",
    nuance: "The musical equivalent of a plot twist - expectation denied but satisfied",
    emotionalShift: "From anticipated closure to new possibility",
    techniques: ["Deceptive cadence", "Voice leading", "Expectation management"]
  }
];

const nuanceCategories = [
  {
    id: "micro-timing",
    name: "Micro-Timing",
    description: "The space between beats where emotion lives",
    examples: ["Rushing into resolution", "Pulling back from cadence", "Breathing between phrases"]
  },
  {
    id: "voice-leading",
    name: "Voice Leading",
    description: "How individual voices move through chord changes",
    examples: ["Common tone connections", "Stepwise motion", "Contrary motion between voices"]
  },
  {
    id: "harmonic-rhythm",
    name: "Harmonic Rhythm",
    description: "The pace of chord changes and their emotional weight",
    examples: ["Accelerating changes for urgency", "Slowing for contemplation", "Syncopated harmony"]
  },
  {
    id: "color-tones",
    name: "Color Tones",
    description: "Extensions and alterations that paint emotional colors",
    examples: ["Add9 for openness", "b13 for tension", "maj7 for floating quality"]
  }
];

export default function TransformationExplorer() {
  const [selectedTransformation, setSelectedTransformation] = useState<string | null>(null);
  const [playbackSpeed, setPlaybackSpeed] = useState([1]);
  const [activeNuance, setActiveNuance] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const selectedTrans = selectedTransformation 
    ? transformations.find(t => t.id === selectedTransformation)
    : null;

  return (
    <div className="space-y-6">
      {/* Transformation Explorer */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Waves className="w-6 h-6 text-primary" />
            <span>Chord Transformations</span>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Explore how chords transform and the emotional nuances they create
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {transformations.map((transformation) => (
              <Card 
                key={transformation.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedTransformation === transformation.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedTransformation(
                  selectedTransformation === transformation.id ? null : transformation.id
                )}
              >
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold">{transformation.name}</h4>
                    
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="font-mono bg-muted px-2 py-1 rounded">
                        {transformation.from.chord}
                      </span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      <span className="font-mono bg-muted px-2 py-1 rounded">
                        {transformation.to.chord}
                      </span>
                    </div>
                    
                    <div className="text-xs text-muted-foreground">
                      {transformation.transformation}
                    </div>
                    
                    <div className="text-sm italic">
                      "{transformation.nuance}"
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Selected Transformation Details */}
          {selectedTrans && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{selectedTrans.name}</span>
                  <div className="flex space-x-2">
                    <Button 
                      size="sm"
                      onClick={() => setIsPlaying(!isPlaying)}
                      data-testid={`button-play-${selectedTrans.id}`}
                    >
                      {isPlaying ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Voice Leading Visualization */}
                <div>
                  <h4 className="font-semibold mb-3">Voice Movement</h4>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="grid grid-cols-2 gap-8">
                      <div className="text-center">
                        <h5 className="text-sm font-medium mb-2">{selectedTrans.from.chord}</h5>
                        <div className="space-y-1">
                          {selectedTrans.from.notes.map((note, index) => (
                            <div key={index} className="bg-background p-2 rounded text-sm font-mono">
                              {note}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <h5 className="text-sm font-medium mb-2">{selectedTrans.to.chord}</h5>
                        <div className="space-y-1">
                          {selectedTrans.to.notes.map((note, index) => (
                            <div key={index} className="bg-background p-2 rounded text-sm font-mono">
                              {note}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center mt-4 p-3 bg-primary/10 rounded">
                      <span className="text-sm font-medium text-primary">
                        {selectedTrans.transformation}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Emotional Analysis */}
                <div>
                  <h4 className="font-semibold mb-3">Emotional Journey</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                      <h5 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Nuance</h5>
                      <p className="text-sm text-blue-700 dark:text-blue-300 italic">
                        "{selectedTrans.nuance}"
                      </p>
                    </div>
                    
                    <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                      <h5 className="font-medium text-green-800 dark:text-green-200 mb-2">Emotional Shift</h5>
                      <p className="text-sm text-green-700 dark:text-green-300">
                        {selectedTrans.emotionalShift}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Playback Controls */}
                <div>
                  <h4 className="font-semibold mb-3">Transformation Speed</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-muted-foreground">Slow</span>
                      <Slider
                        value={playbackSpeed}
                        onValueChange={setPlaybackSpeed}
                        max={3}
                        min={0.5}
                        step={0.1}
                        className="flex-1"
                      />
                      <span className="text-sm text-muted-foreground">Fast</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Speed: {playbackSpeed[0]}x - Hear how timing affects the emotional impact
                    </p>
                  </div>
                </div>

                {/* Applied Techniques */}
                <div>
                  <h4 className="font-semibold mb-3">Techniques Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedTrans.techniques.map((technique, index) => (
                      <span 
                        key={index}
                        className="text-xs bg-muted px-3 py-1 rounded-full"
                      >
                        {technique}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {/* Nuance Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Music2 className="w-6 h-6 text-primary" />
            <span>Musical Nuance Explorer</span>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            The subtle elements that make music emotionally powerful
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {nuanceCategories.map((category) => (
              <Card 
                key={category.id}
                className={`cursor-pointer transition-all ${
                  activeNuance === category.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setActiveNuance(
                  activeNuance === category.id ? null : category.id
                )}
              >
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">{category.name}</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    {category.description}
                  </p>
                  
                  {activeNuance === category.id && (
                    <div className="space-y-2 mt-4 pt-3 border-t">
                      <h5 className="text-sm font-medium">Examples:</h5>
                      {category.examples.map((example, index) => (
                        <div key={index} className="text-xs bg-muted p-2 rounded">
                          • {example}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}