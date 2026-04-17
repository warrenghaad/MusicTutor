import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import NavigationHeader from "@/components/navigation-header";
import LessonSidebar from "@/components/lesson-sidebar";
import PracticeTools from "@/components/practice-tools";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Piano, Music, Play, ChevronRight } from "lucide-react";
import type { Lesson, LessonPath } from "@shared/schema";

export default function PianoLesson() {
  const params = useParams();
  const lessonId = params.lessonId || null;

  const { data: lesson, isLoading: lessonLoading } = useQuery<Lesson>({
    queryKey: ["/api/lessons", lessonId],
    enabled: !!lessonId, // Only run query if lessonId exists
  });

  const { data: paths } = useQuery<LessonPath[]>({
    queryKey: ["/api/instruments/piano/paths"],
  });

  if (lessonLoading) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader activeInstrument="piano" />
        <div className="flex">
          <div className="w-80 bg-card border-r border-border p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-3/4"></div>
            </div>
          </div>
          <div className="flex-1 p-6">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-muted rounded w-1/2"></div>
              <div className="h-96 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show piano practice page even without a specific lesson
  if (!lesson && lessonId) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader activeInstrument="piano" />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-muted-foreground">Lesson not found</p>
          </div>
        </div>
      </div>
    );
  }

  const content = lesson?.content as any;

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader activeInstrument="piano" />
      
      <div className="flex">
        <LessonSidebar 
          instrument="piano" 
          currentLessonId={lessonId || ''}
          paths={paths || []}
        />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-6">
            {/* Lesson Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                <span>Piano</span>
                <ChevronRight className="w-4 h-4" />
                <span>Structured Harmony</span>
                <ChevronRight className="w-4 h-4" />
                <span>Advanced Voicings</span>
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-3" data-testid="text-lesson-title">
                {lesson?.title || "Piano Practice & Voice Leading"}
              </h1>
              <p className="text-lg text-muted-foreground" data-testid="text-lesson-description">
                {lesson?.description || "Explore piano techniques, voice leading, and harmonic progression"}
              </p>
              <div className="flex items-center space-x-4 mt-4">
                <span className="text-sm text-muted-foreground">Duration: {lesson?.duration || 30} min</span>
                <span className="text-sm text-accent-foreground">• Exploring harmonic relationships</span>
              </div>
            </div>

            {/* Theory Section */}
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Voice Leading & Harmonic Movement</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-muted-foreground mb-4">
                        {content?.theory}
                      </p>
                      <div className="space-y-3">
                        {content?.concepts?.map((concept: string, index: number) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span className="font-medium text-sm">{concept}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Piano Keyboard Diagram */}
                    <div className="bg-background rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-foreground mb-3">Rootless Dm9 Voicing</h3>
                      <div className="relative">
                        {/* Simple keyboard representation */}
                        <div className="flex justify-center space-x-1 mb-2">
                          {['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'].map((note, index) => (
                            <div key={index} className={`w-8 h-16 border border-border rounded-b-lg flex items-end justify-center pb-2 text-xs ${
                              ['F', 'C', 'E'].includes(note) && index > 2 ? 'bg-primary text-primary-foreground font-bold' : 'bg-white text-black'
                            }`}>
                              {note}
                            </div>
                          ))}
                        </div>
                        <div className="text-xs text-muted-foreground text-center">F - C - E (3rd, 7th, 9th)</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Chord Progression Practice */}
              <Card>
                <CardHeader>
                  <CardTitle>Progression Study</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-accent-foreground font-medium mb-1">ii-V-I Progression Variations</p>
                        <p className="text-sm text-muted-foreground">Practice different voicing approaches to the classic jazz progression</p>
                      </div>
                      <Button className="flex items-center space-x-2" data-testid="button-play-progression">
                        <Play className="w-4 h-4" />
                        <span>Play</span>
                      </Button>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-4">
                      {content?.progressions?.map((progression: any, index: number) => (
                        <div key={index} className="bg-background rounded-lg p-3">
                          <h4 className="font-medium text-sm mb-2">{progression.name}</h4>
                          <div className="space-y-1">
                            {progression.chords.map((chord: string, chordIndex: number) => (
                              <div key={chordIndex} className="text-sm font-mono">{chord}</div>
                            ))}
                          </div>
                          <Button variant="outline" size="sm" className="w-full mt-2" data-testid={`button-practice-progression-${index}`}>
                            Practice
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Practice Tools */}
              <Card>
                <CardHeader>
                  <CardTitle>Interactive Practice Tools</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <Button className="h-20 flex flex-col space-y-2" data-testid="button-chord-analyzer">
                      <Music className="w-6 h-6" />
                      <span className="text-sm">Chord Analyzer</span>
                    </Button>
                    <Button className="h-20 flex flex-col space-y-2" data-testid="button-voice-leading">
                      <Piano className="w-6 h-6" />
                      <span className="text-sm">Voice Leading</span>
                    </Button>
                    <Button className="h-20 flex flex-col space-y-2" data-testid="button-reharmonization">
                      <Music className="w-6 h-6" />
                      <span className="text-sm">Reharmonization</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
      
      <PracticeTools />
    </div>
  );
}
