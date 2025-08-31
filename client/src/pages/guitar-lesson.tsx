import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import NavigationHeader from "@/components/navigation-header";
import LessonSidebar from "@/components/lesson-sidebar";
import PracticeTools from "@/components/practice-tools";
import ChordBuilder from "@/components/chord-builder";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
                <span className="text-sm text-accent-foreground">• Exploring fretboard geography</span>
              </div>
            </div>

            {/* Interactive Lesson Content */}
            <div className="space-y-8">
              {/* Fretboard Theory Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Harmonic Topology & Voice Leading Architecture</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-muted-foreground mb-4">
                        Exploring how the guitar's inherent tuning system creates both limitations and opportunities for sophisticated harmonic movement. The B-string's major third break fundamentally alters voice leading possibilities, creating asymmetric pathways that mirror the complexity found in Bach's keyboard writing when adapted to fretted instruments.
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="font-medium text-sm">Neo-Riemannian transformations mapped to fretboard geometry</span>
                        </div>
                        <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="font-medium text-sm">Chromatic mediant relationships through cross-string voice leading</span>
                        </div>
                        <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="font-medium text-sm">Quartal/quintal harmonies exploiting open string resonances</span>
                        </div>
                        <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="font-medium text-sm">Hexatonic cycles revealing hidden symmetries in standard tuning</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Advanced Harmonic Analysis */}
                    <div className="bg-background rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-foreground mb-3">Chromatic Planing & Parallel Motion Studies</h3>
                      <div className="relative">
                        <div className="grid grid-cols-4 gap-1 mb-2">
                          <div className="text-xs text-center text-muted-foreground">I7</div>
                          <div className="text-xs text-center text-muted-foreground">♭II7</div>
                          <div className="text-xs text-center text-muted-foreground">ii7</div>
                          <div className="text-xs text-center text-muted-foreground">♭III7</div>
                        </div>
                        <div className="grid grid-cols-4 gap-1 mb-3">
                          <div className="h-8 border border-border rounded flex items-center justify-center text-xs bg-blue-600 text-white font-bold">Δ7</div>
                          <div className="h-8 border border-border rounded flex items-center justify-center text-xs bg-red-600 text-white font-bold">7</div>
                          <div className="h-8 border border-border rounded flex items-center justify-center text-xs bg-green-600 text-white font-bold">m7</div>
                          <div className="h-8 border border-border rounded flex items-center justify-center text-xs bg-purple-600 text-white font-bold">Δ7</div>
                        </div>
                        <div className="text-xs text-muted-foreground mb-2 text-center">Chromatic planing preserving voice leading economy</div>
                        
                        <div className="space-y-2 text-xs">
                          <div className="p-2 bg-muted rounded">
                            <strong>Investigation:</strong> How semitonal voice leading creates smooth motion between distant harmonic areas
                          </div>
                          <div className="p-2 bg-muted rounded">
                            <strong>Application:</strong> Debussy-inspired parallel harmonies adapted to guitar fingering constraints
                          </div>
                        </div>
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
                        <p className="text-accent-foreground font-medium mb-1">Advanced Harmonic Superimposition</p>
                        <p className="text-sm text-muted-foreground">Explore polyharmonic concepts over static harmony using voice leading and chromatic approach patterns</p>
                      </div>
                      <Button className="flex items-center space-x-2" data-testid="button-play-backing">
                        <span>▶</span>
                        <span>Play Backing</span>
                      </Button>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-background rounded-lg p-3">
                        <h4 className="font-medium text-sm mb-2">Harmonic Context</h4>
                        <div className="space-y-1">
                          <div className="text-sm font-mono">CΔ7#11 | CΔ7#11 |</div>
                          <div className="text-sm font-mono">Static harmony exploiting upper extensions</div>
                        </div>
                      </div>
                      
                      <div className="bg-background rounded-lg p-3">
                        <h4 className="font-medium text-sm mb-2">Superimposition Concepts</h4>
                        <div className="space-y-1">
                          <div className="text-sm">F#7alt (tritone sub)</div>
                          <div className="text-sm">Em/D polytonal layers</div>
                          <div className="text-sm">Chromatic approach patterns</div>
                        </div>
                      </div>
                      
                      <div className="bg-background rounded-lg p-3">
                        <h4 className="font-medium text-sm mb-2">Investigation Areas</h4>
                        <div className="space-y-1">
                          <div className="text-xs">• Motivic development through intervallic expansion</div>
                          <div className="text-xs">• Cross-rhythmic displacement creating metric modulation</div>
                          <div className="text-xs">• Harmonic rhythm vs. melodic rhythm independence</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Pattern Understanding Exercise */}
              <Card>
                <CardHeader>
                  <CardTitle>Understanding Why Patterns Work</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-4">
                    <p className="text-accent-foreground font-medium mb-2">Advanced Harmonic Investigations</p>
                    <p className="text-sm text-muted-foreground">
                      Exploring sophisticated relationships between harmonic motion and melodic construction. These investigations assume fluency with traditional harmonic concepts and focus on extending harmonic language through instrumental-specific techniques.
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
