import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import NavigationHeader from "@/components/navigation-header";
import LessonSidebar from "@/components/lesson-sidebar";
import PracticeTools from "@/components/practice-tools";
import ChordBuilder from "@/components/chord-builder";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, Save, CheckCircle } from "lucide-react";
import type { Lesson, LessonPath } from "@shared/schema";

export default function GuitarLesson() {
  const params = useParams();
  const lessonId = params.lessonId || "fretboard-exploration";

  const { data: lesson, isLoading: lessonLoading } = useQuery<Lesson>({
    queryKey: ["/api/lessons", lessonId],
  });

  const { data: paths } = useQuery<LessonPath[]>({
    queryKey: ["/api/instruments/guitar/paths"],
  });

  if (lessonLoading) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader activeInstrument="guitar" />
        <div className="flex">
          <div className="w-80 bg-card border-r border-border p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
            </div>
          </div>
          <div className="flex-1 p-6">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-muted rounded w-1/2"></div>
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-96 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader activeInstrument="guitar" />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-muted-foreground">Lesson not found</p>
          </div>
        </div>
      </div>
    );
  }

  const content = lesson.content as any;

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader activeInstrument="guitar" />
      
      <div className="flex">
        <LessonSidebar 
          instrument="guitar" 
          currentLessonId={lessonId}
          paths={paths || []}
        />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-6">
            {/* Lesson Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                <span>Guitar</span>
                <ChevronRight className="w-4 h-4" />
                <span>Improvisation & Theory</span>
                <ChevronRight className="w-4 h-4" />
                <span>Fretboard Exploration</span>
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-3" data-testid="text-lesson-title">
                {lesson.title}
              </h1>
              <p className="text-lg text-muted-foreground" data-testid="text-lesson-description">
                {lesson.description}
              </p>
              <div className="flex items-center space-x-4 mt-4">
                <span className="text-sm text-muted-foreground">Duration: {lesson.duration} min</span>
                <Progress value={35} className="w-32" />
                <span className="text-sm text-muted-foreground">35% complete</span>
              </div>
            </div>

            {/* Interactive Lesson Content */}
            <div className="space-y-8">
              {/* Fretboard Theory Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Fretboard Geography & Position Playing</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-muted-foreground mb-4">
                        {content.theory}
                      </p>
                      <div className="space-y-3">
                        {content.concepts?.map((concept: string, index: number) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span className="font-medium text-sm">{concept}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Interactive Position Diagram */}
                    <div className="bg-background rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-foreground mb-3">CAGED Position I (C Shape)</h3>
                      <div className="relative">
                        <div className="grid grid-cols-5 gap-1 mb-2">
                          {/* Fret positions */}
                          <div className="text-xs text-center text-muted-foreground">3rd</div>
                          <div className="text-xs text-center text-muted-foreground">5th</div>
                          <div className="text-xs text-center text-muted-foreground">7th</div>
                          <div className="text-xs text-center text-muted-foreground">9th</div>
                          <div className="text-xs text-center text-muted-foreground">12th</div>
                        </div>
                        <div className="grid grid-cols-5 gap-1">
                          <div className="h-8 border border-border rounded flex items-center justify-center text-xs bg-primary text-primary-foreground font-bold">R</div>
                          <div className="h-8 border border-border rounded flex items-center justify-center text-xs bg-accent text-accent-foreground font-bold">3</div>
                          <div className="h-8 border border-border rounded flex items-center justify-center text-xs bg-chart-2 text-white font-bold">5</div>
                          <div className="h-8 border border-border rounded flex items-center justify-center text-xs bg-chart-3 text-accent-foreground font-bold">7</div>
                          <div className="h-8 border border-border rounded flex items-center justify-center text-xs bg-primary text-primary-foreground font-bold">R</div>
                        </div>
                        <div className="text-xs text-muted-foreground mt-2 text-center">Root • 3rd • 5th • 7th intervals across positions</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Improvisation Exercise */}
              <Card>
                <CardHeader>
                  <CardTitle>Modal Improvisation Exercise</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-accent-foreground font-medium mb-1">Dorian Mode Exploration</p>
                        <p className="text-sm text-muted-foreground">Practice improvising over minor ii-V progressions using D Dorian</p>
                      </div>
                      <Button className="flex items-center space-x-2" data-testid="button-play-backing">
                        <span>▶</span>
                        <span>Play Backing</span>
                      </Button>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-background rounded-lg p-3">
                        <h4 className="font-medium text-sm mb-2">Chord Progression</h4>
                        <div className="space-y-1">
                          <div className="text-sm font-mono">Dm7 | G7 |</div>
                          <div className="text-sm font-mono">Dm7 | G7 |</div>
                        </div>
                      </div>
                      
                      <div className="bg-background rounded-lg p-3">
                        <h4 className="font-medium text-sm mb-2">Recommended Scales</h4>
                        <div className="space-y-1">
                          <div className="text-sm">D Dorian (over Dm7)</div>
                          <div className="text-sm">G Mixolydian (over G7)</div>
                        </div>
                      </div>
                      
                      <div className="bg-background rounded-lg p-3">
                        <h4 className="font-medium text-sm mb-2">Focus Areas</h4>
                        <div className="space-y-1">
                          <div className="text-xs">• Modal characteristic tones</div>
                          <div className="text-xs">• Melodic development</div>
                          <div className="text-xs">• Rhythmic variety</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Fretboard Navigation Exercise */}
              <Card>
                <CardHeader>
                  <CardTitle>Fretboard Navigation Exercises</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-4">
                    <p className="text-accent-foreground font-medium mb-2">Position-Based Practice</p>
                    <p className="text-sm text-muted-foreground">
                      Master these exercises to develop fluency across the entire fretboard. Focus on clean position shifts and melodic continuity.
                    </p>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-4">
                    {content.exercises?.map((exercise: any, index: number) => (
                      <div key={index} className="p-4 bg-muted rounded-lg">
                        <h4 className="font-medium text-foreground mb-2">{exercise.name}</h4>
                        <p className="text-sm text-muted-foreground mb-3">{exercise.description}</p>
                        <Button 
                          className="w-full" 
                          data-testid={`button-practice-${index}`}
                        >
                          Start Exercise
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Lesson Navigation */}
              <div className="flex items-center justify-between pt-8 border-t border-border">
                <Button variant="outline" className="flex items-center space-x-2" data-testid="button-previous-lesson">
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </Button>
                
                <div className="flex items-center space-x-4">
                  <Button variant="outline" className="flex items-center space-x-2" data-testid="button-save-progress">
                    <Save className="w-4 h-4" />
                    <span>Save Progress</span>
                  </Button>
                  <Button className="flex items-center space-x-2" data-testid="button-complete-lesson">
                    <CheckCircle className="w-4 h-4" />
                    <span>Complete Lesson</span>
                  </Button>
                </div>
                
                <Button className="flex items-center space-x-2" data-testid="button-next-lesson">
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
      
      <PracticeTools />
    </div>
  );
}
