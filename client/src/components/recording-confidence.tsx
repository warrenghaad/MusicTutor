import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Mic, Play, Square, Volume2, Heart, ChevronRight, CheckCircle } from "lucide-react";

const confidenceSteps = [
  {
    id: "silent-practice",
    title: "Silent Practice",
    description: "Play through your arrangement without recording, focusing purely on musical expression",
    anxiety: "low",
    tips: ["Focus on feel rather than perfection", "Let yourself get lost in the music", "Practice emotional connection to the song"]
  },
  {
    id: "record-no-listen",
    title: "Record & Don't Listen",
    description: "Record yourself but don't play it back - just the act of pressing record",
    anxiety: "medium",
    tips: ["Hit record and forget it's there", "Focus on playing, not the recording", "Delete immediately after if needed"]
  },
  {
    id: "listen-privately",
    title: "Listen Privately",
    description: "Record and listen back privately, with self-compassion",
    anxiety: "medium",
    tips: ["Listen for what you did well", "Notice moments of genuine expression", "Remember it's about the feeling, not perfection"]
  },
  {
    id: "share-trusted",
    title: "Share with Trusted Person",
    description: "Share your recording with someone who supports your musical journey",
    anxiety: "high",
    tips: ["Choose someone who values expression over technique", "Ask for emotional feedback, not technical critique", "Share the story behind the arrangement"]
  }
];

const arrangementSongs = [
  {
    id: "black-hole-sun",
    title: "Black Hole Sun",
    artist: "Soundgarden",
    key: "G",
    difficulty: "Intermediate",
    emotionalThemes: ["introspection", "melancholy", "transformation"],
    arrangementIdeas: [
      "Fingerpicked acoustic version with alternating bass",
      "Jazz chord substitutions for the chorus progression", 
      "Ambient banjo arrangement with open tunings",
      "Piano/vocal arrangement emphasizing the haunting melody"
    ]
  },
  {
    id: "mad-world",
    title: "Mad World",
    artist: "Gary Jules / Tears for Fears",
    key: "Em",
    difficulty: "Beginner",
    emotionalThemes: ["isolation", "contemplation", "vulnerability"],
    arrangementIdeas: [
      "Minimal piano arrangement with space and silence",
      "Fingerstyle guitar with sustained bass notes",
      "Banjo arrangement in minor tuning"
    ]
  },
  {
    id: "hurt",
    title: "Hurt",
    artist: "Johnny Cash / Nine Inch Nails",
    key: "Am",
    difficulty: "Intermediate", 
    emotionalThemes: ["reflection", "regret", "redemption"],
    arrangementIdeas: [
      "Sparse acoustic guitar with emphasis on pauses",
      "Piano arrangement building from simple to complex",
      "Banjo version emphasizing the folk elements"
    ]
  }
];

export default function RecordingConfidence() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [selectedSong, setSelectedSong] = useState<string | null>(null);

  const completeStep = (stepIndex: number) => {
    if (!completedSteps.includes(stepIndex)) {
      setCompletedSteps([...completedSteps, stepIndex]);
    }
  };

  const selectedSongData = selectedSong 
    ? arrangementSongs.find(s => s.id === selectedSong)
    : null;

  return (
    <div className="space-y-6">
      {/* Recording Confidence Builder */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Heart className="w-6 h-6 text-primary" />
            <span>Recording Confidence Journey</span>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Build confidence with recording through gradual exposure and self-compassion
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {confidenceSteps.map((step, index) => {
              const isCompleted = completedSteps.includes(index);
              const isCurrent = currentStep === index;
              const anxietyColor = {
                low: "text-green-600",
                medium: "text-yellow-600", 
                high: "text-red-600"
              }[step.anxiety];

              return (
                <Card 
                  key={step.id}
                  className={`transition-all ${
                    isCurrent ? 'ring-2 ring-primary' : ''
                  } ${isCompleted ? 'bg-green-50 dark:bg-green-950/20' : ''}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        {isCompleted && <CheckCircle className="w-5 h-5 text-green-600" />}
                        <div>
                          <h4 className="font-semibold">{step.title}</h4>
                          <span className={`text-xs ${anxietyColor}`}>
                            {step.anxiety} anxiety
                          </span>
                        </div>
                      </div>
                      {isCurrent && (
                        <Button 
                          onClick={() => completeStep(index)}
                          data-testid={`button-complete-${step.id}`}
                        >
                          Mark Complete
                        </Button>
                      )}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">
                      {step.description}
                    </p>
                    
                    <div className="space-y-1">
                      {step.tips.map((tip, tipIndex) => (
                        <div key={tipIndex} className="text-xs text-muted-foreground flex items-center">
                          <span className="w-1 h-1 bg-primary rounded-full mr-2"></span>
                          {tip}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Progress</span>
              <span className="text-sm text-muted-foreground">
                {completedSteps.length}/{confidenceSteps.length} steps
              </span>
            </div>
            <Progress value={(completedSteps.length / confidenceSteps.length) * 100} />
          </div>
        </CardContent>
      </Card>

      {/* Song Selection for Arrangement */}
      <Card>
        <CardHeader>
          <CardTitle>Arrangement Practice Songs</CardTitle>
          <p className="text-sm text-muted-foreground">
            Songs chosen for their emotional depth and arrangement potential
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {arrangementSongs.map((song) => (
              <Card 
                key={song.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedSong === song.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedSong(
                  selectedSong === song.id ? null : song.id
                )}
              >
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div>
                      <h4 className="font-semibold">{song.title}</h4>
                      <p className="text-sm text-muted-foreground">{song.artist}</p>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-xs">
                      <span>Key: {song.key}</span>
                      <span>{song.difficulty}</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {song.emotionalThemes.map((theme, index) => (
                        <span 
                          key={index}
                          className="text-xs bg-muted px-2 py-1 rounded"
                        >
                          {theme}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Selected Song Details */}
          {selectedSongData && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>
                  {selectedSongData.title} - Arrangement Ideas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Emotional Themes</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedSongData.emotionalThemes.map((theme, index) => (
                        <span 
                          key={index}
                          className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                        >
                          {theme}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Arrangement Approaches</h4>
                    <div className="space-y-2">
                      {selectedSongData.arrangementIdeas.map((idea, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                          <ChevronRight className="w-4 h-4 text-primary" />
                          <span className="text-sm">{idea}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button 
                      className="flex items-center space-x-2"
                      onClick={() => setIsRecording(!isRecording)}
                      data-testid={`button-record-${selectedSongData.id}`}
                    >
                      {isRecording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      <span>{isRecording ? 'Stop Recording' : 'Start Recording'}</span>
                    </Button>
                    <Button variant="outline" data-testid={`button-practice-${selectedSongData.id}`}>
                      <Play className="w-4 h-4 mr-2" />
                      Practice Mode
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {/* Recording Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Overcoming Recording Anxiety</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Before Recording</h4>
              <div className="space-y-2 text-sm">
                <div className="p-3 bg-muted rounded-lg">
                  <strong>Set intention, not expectation:</strong> Focus on expressing the emotion of the song
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <strong>Practice self-compassion:</strong> You're capturing a moment in your musical journey
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <strong>Choose your energy:</strong> Record when you feel connected to the music
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">During Recording</h4>
              <div className="space-y-2 text-sm">
                <div className="p-3 bg-muted rounded-lg">
                  <strong>Focus on feeling:</strong> Let the music move through you rather than controlling every note
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <strong>Embrace imperfection:</strong> The "mistakes" often contain the most authentic expression
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <strong>Stay present:</strong> If you notice anxiety, return to the music and breath
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}