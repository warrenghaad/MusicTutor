import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import NavigationHeader from "@/components/navigation-header";
import LessonSidebar from "@/components/lesson-sidebar";
import PracticeTools from "@/components/practice-tools";
import SongArranger from "@/components/song-arranger";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Music, Users, Play, ChevronRight, FileMusic, Download } from "lucide-react";
import type { Lesson, LessonPath, Song, ClassicalPiece } from "@shared/schema";

export default function BanjoLesson() {
  const params = useParams();
  const [practiceToolsVisible, setPracticeToolsVisible] = useState(false);
  const lessonId = params.lessonId || null;

  const { data: lesson, isLoading: lessonLoading } = useQuery<Lesson>({
    queryKey: ["/api/lessons", lessonId],
    enabled: !!lessonId, // Only run query if lessonId exists
  });

  const { data: paths } = useQuery<LessonPath[]>({
    queryKey: ["/api/instruments/banjo/paths"],
  });

  // Sample data for demonstration
  const { data: songs } = useQuery<Song[]>({
    queryKey: ["/api/songs"],
  });

  const { data: classicalPieces } = useQuery<ClassicalPiece[]>({
    queryKey: ["/api/classical-pieces"],
  });

  if (lessonLoading) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader activeInstrument="banjo" />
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

  // Show banjo practice page even without a specific lesson
  if (!lesson && lessonId) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader activeInstrument="banjo" />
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
      <NavigationHeader activeInstrument="banjo" />
      
      <div className="flex">
        <LessonSidebar 
          instrument="banjo" 
          currentLessonId={lessonId || ''}
          paths={paths || []}
          onOpenPracticeTools={() => setPracticeToolsVisible(true)}
        />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-6">
            {/* Lesson Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                <span>Banjo</span>
                <ChevronRight className="w-4 h-4" />
                <span>Song Arrangements</span>
                <ChevronRight className="w-4 h-4" />
                <span>Pop Song Conversion</span>
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-3" data-testid="text-lesson-title">
                {lesson?.title || "Banjo Practice & Arrangements"}
              </h1>
              <p className="text-lg text-muted-foreground" data-testid="text-lesson-description">
                {lesson?.description || "Explore banjo techniques, arrangements, and classical pieces"}
              </p>
              <div className="flex items-center space-x-4 mt-4">
                <span className="text-sm text-muted-foreground">Duration: {lesson?.duration || 25} min</span>
                <span className="text-sm text-accent-foreground">• Arranging musical stories</span>
              </div>
            </div>

            {/* Theory Section */}
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Arrangement Principles</CardTitle>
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
                    
                    {/* Tablature Example */}
                    <div className="bg-background rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-foreground mb-3">Fingerpicking Pattern</h3>
                      <div className="relative">
                        <div className="space-y-1 font-mono text-sm">
                          <div>G |--0---2---0---2--|</div>
                          <div>D |----0---0---0----|</div>
                          <div>G |0---0---0---0----|</div>
                          <div>B |--3---3---3---3--|</div>
                          <div>D |0---0---0---0----|</div>
                        </div>
                        <div className="text-xs text-muted-foreground mt-2">Standard G tuning • Thumb alternates bass</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Song Library */}
              <Card>
                <CardHeader>
                  <CardTitle>Pop Song Arrangements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-4">
                    <p className="text-accent-foreground font-medium mb-2">Ready-to-Play Arrangements</p>
                    <p className="text-sm text-muted-foreground">
                      These songs have been arranged specifically for banjo with optional ensemble parts
                    </p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    {content?.examples?.map((example: any, index: number) => (
                      <div key={index} className="bg-muted rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium text-foreground">{example.song}</h4>
                          <Button size="sm" variant="outline" data-testid={`button-view-arrangement-${index}`}>
                            <FileMusic className="w-4 h-4 mr-1" />
                            View
                          </Button>
                        </div>
                        <div className="space-y-2">
                          {example.techniques.map((technique: string, techIndex: number) => (
                            <div key={techIndex} className="text-xs bg-background rounded px-2 py-1 inline-block mr-2">
                              {technique}
                            </div>
                          ))}
                        </div>
                        <Button className="w-full mt-3" data-testid={`button-practice-song-${index}`}>
                          <Play className="w-4 h-4 mr-2" />
                          Practice
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Classical Pieces */}
              <Card>
                <CardHeader>
                  <CardTitle>Classical Banjo Library</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-chart-1/10 border border-chart-1/20 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-foreground font-medium">Bach Invention No. 13 (Banjo Adaptation)</p>
                      <Button size="sm" variant="outline" data-testid="button-download-score">
                        <Download className="w-4 h-4 mr-1" />
                        Score
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Originally composed for keyboard, adapted for banjo with focus on two-voice independence
                    </p>
                    <div className="flex space-x-2">
                      <div className="text-xs bg-background rounded px-2 py-1">Counterpoint</div>
                      <div className="text-xs bg-background rounded px-2 py-1">Two-voice independence</div>
                      <div className="text-xs bg-background rounded px-2 py-1">Intermediate</div>
                    </div>
                    <Button className="w-full mt-3" data-testid="button-practice-bach">
                      <Play className="w-4 h-4 mr-2" />
                      Practice with Guide
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Arrangement Tools */}
              <Card>
                <CardHeader>
                  <CardTitle>Create Your Own Arrangement</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    {/* Chord Converter Tool */}
                    <div className="bg-muted rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <Music className="w-5 h-5 text-primary" />
                        <h4 className="font-medium">Chord Converter</h4>
                      </div>
                      <div className="space-y-2">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="bg-background rounded p-2">
                            <div className="font-medium mb-1">Standard → G Tuning</div>
                            <div>C → G: 3rd fret</div>
                            <div>F → C: 5th fret</div>
                            <div>G → D: 7th fret</div>
                          </div>
                          <div className="bg-background rounded p-2">
                            <div className="font-medium mb-1">Quick Conversions</div>
                            <div>Dm → Am: Down 5</div>
                            <div>A7 → E7: Down 5</div>
                            <div>Capo +2 = D tuning</div>
                          </div>
                        </div>
                        <Button size="sm" className="w-full" data-testid="button-chord-converter">
                          <Music className="w-4 h-4 mr-1" />
                          Open Converter
                        </Button>
                      </div>
                    </div>

                    {/* Tab Generator Tool */}
                    <div className="bg-muted rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <FileMusic className="w-5 h-5 text-primary" />
                        <h4 className="font-medium">Tab Generator</h4>
                      </div>
                      <div className="space-y-2">
                        <div className="bg-background rounded p-2 text-xs font-mono">
                          <div>G |--0---2---0---2--|</div>
                          <div>D |----0---0---0----|</div>
                          <div>G |0---0---0---0----|</div>
                          <div>B |--3---3---3---3--|</div>
                          <div>D |0---0---0---0----|</div>
                        </div>
                        <Button size="sm" className="w-full" data-testid="button-tab-generator">
                          <FileMusic className="w-4 h-4 mr-1" />
                          Generate Tab
                        </Button>
                      </div>
                    </div>

                    {/* Ensemble Writer Tool */}
                    <div className="bg-muted rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <Users className="w-5 h-5 text-primary" />
                        <h4 className="font-medium">Ensemble Writer</h4>
                      </div>
                      <div className="space-y-2">
                        <div className="grid grid-cols-1 gap-1 text-xs">
                          <div className="bg-background rounded p-1 px-2">🪕 Banjo: Melody + Rolls</div>
                          <div className="bg-background rounded p-1 px-2">🎸 Guitar: Chord Comp</div>
                          <div className="bg-background rounded p-1 px-2">🎻 Fiddle: Harmony Line</div>
                          <div className="bg-background rounded p-1 px-2">🎵 Bass: Root Motion</div>
                        </div>
                        <Button size="sm" className="w-full" data-testid="button-ensemble-writer">
                          <Users className="w-4 h-4 mr-1" />
                          Write Parts
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Song Arranger Section */}
              <div className="mt-8">
                <SongArranger />
              </div>
            </div>
          </div>
        </main>
      </div>
      
      <PracticeTools 
        isVisible={practiceToolsVisible}
        onClose={() => setPracticeToolsVisible(false)}
      />
    </div>
  );
}
