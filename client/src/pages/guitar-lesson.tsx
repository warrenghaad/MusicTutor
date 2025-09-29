import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import NavigationHeader from "@/components/navigation-header";
import LessonSidebar from "@/components/lesson-sidebar";
import PracticeTools from "@/components/practice-tools";
import ChordBuilder from "@/components/chord-builder";
import SongArranger from "@/components/song-arranger";
import NarrativeProgressions from "@/components/narrative-progressions";
import AiChat from "@/components/ai-chat";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronLeft, ChevronRight, Save, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";
import type { Lesson, LessonPath, DailyAssignment } from "@shared/schema";
import { audioEngine } from "@/utils/audioEngine";

export default function GuitarLesson() {
  const params = useParams();
  const [expandedConcept, setExpandedConcept] = useState<string | null>(null);
  const [practiceToolsVisible, setPracticeToolsVisible] = useState(false);
  
  // Get today's date for daily assignment
  const today = new Date().toISOString().split('T')[0];
  
  // Fetch today's assignment to see if it's a guitar lesson
  const { data: todayAssignment } = useQuery<DailyAssignment>({
    queryKey: ["/api/daily-assignments", today],
  });
  
  // Use lessonId from URL, or from today's assignment if it's guitar, otherwise null
  const lessonId = params.lessonId || 
    (todayAssignment?.instrumentId === "guitar" ? todayAssignment.lessonId : null);

  const handlePlayProgression = async (chords: string[]) => {
    try {
      await audioEngine.playProgression(chords, 80, '1n');
    } catch (error) {
      console.error('Audio playback error:', error);
    }
  };

  const handlePlayChord = async (chord: string) => {
    try {
      await audioEngine.playChord(chord, '2n');
    } catch (error) {
      console.error('Audio playback error:', error);
    }
  };

  const { data: lesson, isLoading: lessonLoading } = useQuery<Lesson>({
    queryKey: ["/api/lessons", lessonId],
    enabled: !!lessonId, // Only run query if lessonId exists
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

  // Show guitar practice page even without a specific lesson
  if (!lesson && lessonId) {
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

  const content = lesson?.content as any;

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader activeInstrument="guitar" />
      
      <div className="flex">
        <LessonSidebar 
          instrument="guitar" 
          currentLessonId={lessonId || ''}
          paths={paths || []}
          onOpenPracticeTools={() => setPracticeToolsVisible(true)}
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
                {lesson?.title || "Guitar Practice & Exploration"}
              </h1>
              <p className="text-lg text-muted-foreground" data-testid="text-lesson-description">
                {lesson?.description || "Explore guitar techniques, music theory, and practice tools"}
              </p>
              <div className="flex items-center space-x-4 mt-4">
                <span className="text-sm text-muted-foreground">Duration: {lesson?.duration || 30} min</span>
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
                        <Collapsible>
                          <CollapsibleTrigger className="flex items-center justify-between w-full p-3 bg-muted rounded-lg hover:bg-muted/80">
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-primary rounded-full"></div>
                              <span className="font-medium text-sm">Neo-Riemannian transformations mapped to fretboard geometry</span>
                            </div>
                            <ChevronDown className="w-4 h-4" />
                          </CollapsibleTrigger>
                          <CollapsibleContent className="p-3 bg-background border rounded-lg mt-2">
                            <div className="space-y-3">
                              <p className="text-xs text-muted-foreground">
                                <strong>Theory:</strong> Neo-Riemannian theory describes smooth voice leading between triads through minimal pitch movement. On guitar, these transformations create geometric patterns.
                              </p>
                              <div className="p-2 bg-muted rounded text-xs">
                                <strong>Example - P transformation (C to Am):</strong><br/>
                                C: C(8th fret, 6th) - E(2nd fret, 4th) - G(15th fret, 1st)<br/>
                                Am: A(5th fret, 6th) - E(2nd fret, 4th) - C(13th fret, 1st)<br/>
                                <em>Common tone E stays, C and G move by step</em>
                              </div>
                              <Button size="sm" onClick={() => handlePlayProgression(['C', 'Am'])}>▶ Hear P Transform</Button>
                            </div>
                          </CollapsibleContent>
                        </Collapsible>

                        <Collapsible>
                          <CollapsibleTrigger className="flex items-center justify-between w-full p-3 bg-muted rounded-lg hover:bg-muted/80">
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-primary rounded-full"></div>
                              <span className="font-medium text-sm">Chromatic mediant relationships through cross-string voice leading</span>
                            </div>
                            <ChevronDown className="w-4 h-4" />
                          </CollapsibleTrigger>
                          <CollapsibleContent className="p-3 bg-background border rounded-lg mt-2">
                            <div className="space-y-3">
                              <p className="text-xs text-muted-foreground">
                                <strong>Theory:</strong> Chromatic mediants are chords whose roots are a third apart but share no common tones. The voice leading creates dramatic harmonic shifts.
                              </p>
                              <div className="p-2 bg-muted rounded text-xs">
                                <strong>Example - C to Ab (chromatic mediant):</strong><br/>
                                C: C(8th fret, 6th) - E(2nd fret, 4th) - G(15th fret, 1st)<br/>
                                Ab: Ab(4th fret, 6th) - C(1st fret, 4th) - Eb(11th fret, 1st)<br/>
                                <em>No common tones - creates "romantic, rich" quality</em>
                              </div>
                              <Button size="sm" onClick={() => handlePlayProgression(['C', 'Ab'])}>▶ Hear Chromatic Mediant</Button>
                            </div>
                          </CollapsibleContent>
                        </Collapsible>

                        <Collapsible>
                          <CollapsibleTrigger className="flex items-center justify-between w-full p-3 bg-muted rounded-lg hover:bg-muted/80">
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-primary rounded-full"></div>
                              <span className="font-medium text-sm">Quartal/quintal harmonies exploiting open string resonances</span>
                            </div>
                            <ChevronDown className="w-4 h-4" />
                          </CollapsibleTrigger>
                          <CollapsibleContent className="p-3 bg-background border rounded-lg mt-2">
                            <div className="space-y-3">
                              <p className="text-xs text-muted-foreground">
                                <strong>Theory:</strong> Quartal harmony stacks 4ths instead of 3rds. Guitar's tuning in 4ths (except G-B) makes these harmonies naturally resonate.
                              </p>
                              <div className="p-2 bg-muted rounded text-xs">
                                <strong>Example - Quartal voicing using open strings:</strong><br/>
                                Open D - G(3rd fret, 6th) - C(1st fret, 5th) - F(3rd fret, 4th)<br/>
                                <em>Perfect 4ths: G-C-F-D (with D resonating as open string)</em>
                              </div>
                              <div className="text-xs text-muted-foreground">
                                <strong>Excerpt inspiration:</strong> McCoy Tyner's quartal voicings, Bill Evans' left hand structures
                              </div>
                            </div>
                          </CollapsibleContent>
                        </Collapsible>

                        <Collapsible>
                          <CollapsibleTrigger className="flex items-center justify-between w-full p-3 bg-muted rounded-lg hover:bg-muted/80">
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-primary rounded-full"></div>
                              <span className="font-medium text-sm">Hexatonic cycles revealing hidden symmetries in standard tuning</span>
                            </div>
                            <ChevronDown className="w-4 h-4" />
                          </CollapsibleTrigger>
                          <CollapsibleContent className="p-3 bg-background border rounded-lg mt-2">
                            <div className="space-y-3">
                              <p className="text-xs text-muted-foreground">
                                <strong>Theory:</strong> Hexatonic (6-note) scales create symmetrical patterns. Two augmented triads a semitone apart form these cycles.
                              </p>
                              <div className="p-2 bg-muted rounded text-xs">
                                <strong>Example - C+ and Db+ hexatonic cycle:</strong><br/>
                                C-E-G# (C+) and Db-F-A (Db+)<br/>
                                Combined: C-Db-E-F-G#-A<br/>
                                <em>Guitar fingering: Creates repeating patterns every 4 frets</em>
                              </div>
                              <div className="text-xs text-muted-foreground">
                                <strong>Excerpt inspiration:</strong> Scriabin's late piano works, Coltrane's "Giant Steps" harmony
                              </div>
                            </div>
                          </CollapsibleContent>
                        </Collapsible>
                      </div>
                    </div>
                    
                    {/* Advanced Harmonic Analysis */}
                    <div className="bg-background rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-foreground mb-3">Chromatic Planing & Parallel Motion Studies</h3>
                      <div className="relative mb-6">
                        <ChordBuilder />
                      </div>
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
                          <div className="p-2 bg-accent/20 rounded">
                            <strong>Wide Interval Voicings:</strong> Exploiting the guitar's ability to place notes far apart vertically - using extreme registers simultaneously for open, atmospheric textures
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Wide Interval Voicing Studies */}
              <Card>
                <CardHeader>
                  <CardTitle>Wide Interval Voicing Architecture</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-muted-foreground mb-4">
                        The guitar's range and string layout allow for dramatic vertical spacing - creating harmonies where bass notes and soprano lines are separated by multiple octaves. This approach opens up harmonic possibilities reminiscent of orchestral writing, where different instrumental families occupy distinct registers.
                      </p>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-muted rounded-lg">
                          <h4 className="font-medium text-sm mb-2">Bass/Soprano Polarity</h4>
                          <p className="text-xs text-muted-foreground">
                            Using the low E and high E strings as harmonic anchors while leaving the middle register open or sparsely populated
                          </p>
                        </div>
                        
                        <div className="p-3 bg-muted rounded-lg">
                          <h4 className="font-medium text-sm mb-2">Intervallic Expansion</h4>
                          <p className="text-xs text-muted-foreground">
                            Starting with close intervals and systematically widening them across string boundaries to create spatial harmony
                          </p>
                        </div>
                        
                        <div className="p-3 bg-muted rounded-lg">
                          <h4 className="font-medium text-sm mb-2">Harmonic Stratification</h4>
                          <p className="text-xs text-muted-foreground">
                            Creating distinct harmonic layers where each register functions semi-independently - bass pedals, mid-range chordal movement, high melodic activity
                          </p>
                        </div>
                        
                        <div className="p-3 bg-accent/20 rounded-lg">
                          <h4 className="font-medium text-sm mb-2">Vertical Relationship Mapping</h4>
                          <p className="text-xs text-muted-foreground">
                            Connecting distant notes through intervallic logic, voice leading patterns, and harmonic function - creating coherent relationships across extreme registers
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-background rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-foreground mb-3">Wide Voicing Example</h3>
                      <div className="relative">
                        <div className="text-xs text-center text-muted-foreground mb-2">Cmaj7 - Wide Voicing</div>
                        
                        {/* String representation */}
                        <div className="space-y-1 font-mono text-xs mb-3">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">E (1st):</span>
                            <span className="bg-blue-500 text-white px-2 py-1 rounded">G (15th fret)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">B (2nd):</span>
                            <span className="text-muted-foreground">—</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">G (3rd):</span>
                            <span className="text-muted-foreground">—</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">D (4th):</span>
                            <span className="bg-green-500 text-white px-2 py-1 rounded">E (2nd fret)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">A (5th):</span>
                            <span className="text-muted-foreground">—</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">E (6th):</span>
                            <span className="bg-red-600 text-white px-2 py-1 rounded">C (8th fret)</span>
                          </div>
                        </div>
                        
                        <div className="text-xs text-muted-foreground">
                          <div className="mb-1"><strong>Intervals:</strong> Root (C) - Major 3rd (E) - Perfect 5th (G)</div>
                          <div className="mb-1"><strong>Spacing:</strong> 2+ octaves between bass and soprano</div>
                          <div className="mb-2"><strong>Relationships:</strong> C→E (compound major 3rd), E→G (minor 3rd), C→G (compound perfect 5th)</div>
                        </div>
                        
                        <div className="mt-3 p-2 bg-accent/10 rounded text-xs">
                          <strong>Connecting Movement:</strong> When the bass C moves to F (4th), the soprano G can move to A (2nd) - maintaining the compound 3rd relationship across registers while creating smooth voice leading in each layer.
                        </div>
                        
                        <div className="mt-3 space-y-2">
                          <div className="text-xs font-medium">Emotional Transformation Examples:</div>
                          <div className="p-2 bg-blue-50 dark:bg-blue-950/20 rounded text-xs">
                            <div className="flex items-center justify-between">
                              <div>
                                <strong>C - Dbmaj7 - F</strong><br/>
                                "Mysterious, lush" quality (Clair de Lune style)
                              </div>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handlePlayProgression(['C', 'Dbmaj7', 'F'])}
                                data-testid="button-play-mysterious"
                              >
                                ▶
                              </Button>
                            </div>
                          </div>
                          <div className="p-2 bg-purple-50 dark:bg-purple-950/20 rounded text-xs">
                            <div className="flex items-center justify-between">
                              <div>
                                <strong>C - Ab - Dm - G</strong><br/>
                                "Romantic, rich" with longing quality
                              </div>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handlePlayProgression(['C', 'Ab', 'Dm', 'G'])}
                                data-testid="button-play-romantic"
                              >
                                ▶
                              </Button>
                            </div>
                          </div>
                          <div className="p-2 bg-green-50 dark:bg-green-950/20 rounded text-xs">
                            <div className="flex items-center justify-between">
                              <div>
                                <strong>C - Bb - Ab - Gb</strong><br/>
                                "Dark, brooding" descending transformation
                              </div>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handlePlayProgression(['C', 'Bb', 'Ab', 'Gb'])}
                                data-testid="button-play-dark"
                              >
                                ▶
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Melody + Harmony Integration */}
              <Card>
                <CardHeader>
                  <CardTitle>Simultaneous Melody & Harmony Techniques</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-muted-foreground mb-4">
                        Developing the ability to play melody and chords simultaneously requires understanding how to distribute musical information across the instrument. This involves bass line independence, inner voice movement, and melodic soprano lines - essentially becoming a one-person ensemble.
                      </p>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-muted rounded-lg">
                          <h4 className="font-medium text-sm mb-2">Thumb Independence</h4>
                          <p className="text-xs text-muted-foreground">
                            Bass line on lower strings with thumb while fingers handle melody and inner harmonies - classical fingerstyle applied to contemporary contexts
                          </p>
                        </div>
                        
                        <div className="p-3 bg-muted rounded-lg">
                          <h4 className="font-medium text-sm mb-2">Chord-Melody Integration</h4>
                          <p className="text-xs text-muted-foreground">
                            Embedding melody notes within chord voicings, creating flowing transitions between harmonic and melodic material
                          </p>
                        </div>
                        
                        <div className="p-3 bg-muted rounded-lg">
                          <h4 className="font-medium text-sm mb-2">Pedal Point Techniques</h4>
                          <p className="text-xs text-muted-foreground">
                            Using open strings as harmonic anchors while creating melodic and harmonic movement in other voices
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-background rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-foreground mb-3">Practical Example: "Georgia on My Mind" Style</h3>
                      <div className="space-y-3">
                        <div className="p-2 bg-accent/10 rounded text-xs">
                          <strong>Bass Line:</strong> Root movement in quarter notes (thumb on 6th/5th strings)
                        </div>
                        <div className="p-2 bg-accent/10 rounded text-xs">
                          <strong>Inner Harmony:</strong> Guide tones on 3rd/4th strings (middle fingers)
                        </div>
                        <div className="p-2 bg-accent/10 rounded text-xs">
                          <strong>Melody:</strong> Lead line on 1st/2nd strings (ring/pinky fingers)
                        </div>
                        <div className="mt-3 p-2 bg-blue-50 dark:bg-blue-950/20 rounded text-xs">
                          <strong>Challenge:</strong> Each voice maintains its own rhythm and phrasing while contributing to the overall harmonic movement
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Improvisation Exercise */}
              <Card>
                <CardHeader>
                  <CardTitle>Advanced Expression Techniques</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-accent-foreground font-medium mb-1">Advanced Harmonic Superimposition</p>
                        <p className="text-sm text-muted-foreground">Explore polyharmonic concepts over static harmony using voice leading and chromatic approach patterns</p>
                      </div>
                      <Button 
                        className="flex items-center space-x-2" 
                        data-testid="button-play-backing"
                        onClick={() => handlePlayProgression(['CΔ7#11', 'CΔ7#11', 'CΔ7#11', 'CΔ7#11'])}
                      >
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
                          <div className="text-xs">• Banjo-style lead techniques for percussive melodic attack</div>
                          <div className="text-xs">• 12-string micro-bending for vocal-like pitch inflection</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 12-String Vocal Expression */}
              <Card>
                <CardHeader>
                  <CardTitle>12-String as Vocal Instrument</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-muted-foreground mb-4">
                        The 12-string guitar's natural chorus effect and increased string tension create perfect conditions for vocal-like expression. The doubled strings allow for micro-tonal bending and pitch inflection that mimics the subtle variations found in human vocalization.
                      </p>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-muted rounded-lg">
                          <h4 className="font-medium text-sm mb-2">Micro-Bending Techniques</h4>
                          <p className="text-xs text-muted-foreground">
                            Using the string pairs to create quarter-tone and smaller pitch variations - like vocal glissandos and pitch drops that never land on discrete notes
                          </p>
                        </div>
                        
                        <div className="p-3 bg-muted rounded-lg">
                          <h4 className="font-medium text-sm mb-2">Sympathetic Resonance</h4>
                          <p className="text-xs text-muted-foreground">
                            Exploiting the natural ringing of octave strings to create sustain and harmonic complexity that mirrors vocal formants
                          </p>
                        </div>
                        
                        <div className="p-3 bg-muted rounded-lg">
                          <h4 className="font-medium text-sm mb-2">Dynamic Expression</h4>
                          <p className="text-xs text-muted-foreground">
                            Using attack variations and string damping to simulate vocal dynamics - from whisper-soft to full-voice intensity
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-background rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-foreground mb-3">Vocal-Like Phrase Example</h3>
                      <div className="space-y-3">
                        <div className="p-2 bg-accent/10 rounded text-xs">
                          <strong>Phrase Start:</strong> Gentle attack, slight pitch bend up (like vocal onset)
                        </div>
                        <div className="p-2 bg-accent/10 rounded text-xs">
                          <strong>Sustain:</strong> Micro-vibrato using slight finger pressure variations
                        </div>
                        <div className="p-2 bg-accent/10 rounded text-xs">
                          <strong>Phrase End:</strong> Pitch drop and natural decay (like vocal breath ending)
                        </div>
                        <div className="mt-3 p-2 bg-blue-50 dark:bg-blue-950/20 rounded text-xs">
                          <strong>Key Insight:</strong> No discrete note boundaries - everything flows like speech intonation
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Car Study: Immediate Application */}
              <Card>
                <CardHeader>
                  <CardTitle>🚗 Study Now, Play in 20 Minutes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
                    <h3 className="text-blue-900 dark:text-blue-100 font-semibold mb-2">Today's Focus: "Mysterious Lush" Voicing</h3>
                    <p className="text-blue-800 dark:text-blue-200 text-sm">
                      Master the C - Dbmaj7 - F progression using wide interval voicings that create that Debussy-like atmospheric quality.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">🧠 Mental Preparation (Car Study)</h4>
                      <div className="space-y-3">
                        <div className="p-3 bg-muted rounded-lg">
                          <h5 className="font-medium text-sm mb-1">Harmonic Analysis</h5>
                          <p className="text-xs text-muted-foreground">
                            C to Db = chromatic mediant (mysterious quality)<br/>
                            Wide voicing: Bass C (6th string) → High G (1st string) = 2+ octaves
                          </p>
                        </div>
                        
                        <div className="p-3 bg-muted rounded-lg">
                          <h5 className="font-medium text-sm mb-1">Voice Leading Logic</h5>
                          <p className="text-xs text-muted-foreground">
                            Keep common tones, move chromatically where possible<br/>
                            C→Db (bass), G→Ab (soprano) = parallel chromatic motion
                          </p>
                        </div>
                        
                        <div className="p-3 bg-muted rounded-lg">
                          <h5 className="font-medium text-sm mb-1">Fingering Strategy</h5>
                          <p className="text-xs text-muted-foreground">
                            Use thumb for bass notes (6th string)<br/>
                            Ring finger handles soprano line (1st string)<br/>
                            Middle finger for inner voice (4th string)
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-3">🎸 Immediate Application (At Home)</h4>
                      <div className="space-y-3 font-mono text-sm">
                        <div className="p-3 bg-background border rounded">
                          <div className="text-xs text-muted-foreground mb-2">C Major Wide Voicing:</div>
                          <div className="space-y-1">
                            <div>E (1st): G (15th fret) ← soprano</div>
                            <div>B (2nd): —</div>
                            <div>G (3rd): —</div>
                            <div>D (4th): E (2nd fret) ← inner voice</div>
                            <div>A (5th): —</div>
                            <div>E (6th): C (8th fret) ← bass</div>
                          </div>
                        </div>
                        
                        <div className="p-3 bg-background border rounded">
                          <div className="text-xs text-muted-foreground mb-2">Dbmaj7 Wide Voicing:</div>
                          <div className="space-y-1">
                            <div>E (1st): Ab (16th fret) ← move up 1 fret</div>
                            <div>B (2nd): —</div>
                            <div>G (3rd): —</div>
                            <div>D (4th): F (3rd fret) ← move up 1 fret</div>
                            <div>A (5th): —</div>
                            <div>E (6th): Db (9th fret) ← move up 1 fret</div>
                          </div>
                        </div>
                        
                        <div className="p-3 bg-accent/10 rounded">
                          <div className="text-xs font-medium">Waltz Rhythm Pattern (3/4 time):</div>
                          <div className="text-xs mt-2 font-mono space-y-1">
                            <div><strong>Beat 1:</strong> Bass note (thumb) - strong downbeat</div>
                            <div><strong>Beat 2:</strong> Inner voice (middle finger)</div>
                            <div><strong>Beat 3:</strong> Soprano note (ring finger)</div>
                            <div className="mt-2 text-muted-foreground">
                              C measure: C(low) - E - G(high)<br/>
                              Db measure: Db(low) - F - Ab(high)<br/>
                              F measure: F(low) - A - C(high)
                            </div>
                          </div>
                        </div>
                        
                        <div className="p-3 bg-background border rounded">
                          <div className="text-xs font-medium mb-2">Standard Notation (Treble Clef):</div>
                          <div className="text-xs font-mono space-y-1">
                            <div><strong>Measure 1 (C):</strong></div>
                            <div>Beat 1: C below staff (8va down)</div>
                            <div>Beat 2: E (1st space)</div>
                            <div>Beat 3: G (2nd line, 8va up)</div>
                            <div className="mt-2"><strong>Measure 2 (Dbmaj7):</strong></div>
                            <div>Beat 1: Db below staff (8va down)</div>
                            <div>Beat 2: F (1st line)</div>
                            <div>Beat 3: Ab (above staff, 8va up)</div>
                            <div className="mt-2"><strong>Measure 3 (F):</strong></div>
                            <div>Beat 1: F below staff (8va down)</div>
                            <div>Beat 2: A (2nd space)</div>
                            <div>Beat 3: C (3rd space, 8va up)</div>
                          </div>
                        </div>
                        
                        <div className="p-3 bg-blue-50 dark:bg-blue-950/20 border rounded">
                          <div className="text-xs font-medium mb-2">Top Melody Line (1st & 2nd strings):</div>
                          <div className="text-xs font-mono space-y-1">
                            <div><strong>Measure 1:</strong> G (15th fret, 1st string) → B (17th fret, 1st string)</div>
                            <div><strong>Measure 2:</strong> Ab (16th fret, 1st string) → C (17th fret, 1st string)</div>
                            <div><strong>Measure 3:</strong> C (13th fret, 1st string) → F (13th fret, 2nd string)</div>
                            <div className="mt-2 text-muted-foreground">
                              Creates a flowing melody: G-B-Ab-C-C-F<br/>
                              Notice the chromatic approach: G→Ab (dramatic leap down)<br/>
                              Then stepwise motion: Ab→C, C→F
                            </div>
                          </div>
                        </div>
                        
                        <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 border rounded">
                          <div className="text-xs font-medium mb-2">Complete Texture (Bass + Melody):</div>
                          <div className="text-xs font-mono space-y-1">
                            <div><strong>Measure 1:</strong></div>
                            <div>• Bass: C (8th fret, 6th string) on beat 1</div>
                            <div>• Melody: G-B flowing on top (1st string)</div>
                            <div><strong>Measure 2:</strong></div>
                            <div>• Bass: Db (9th fret, 6th string) on beat 1</div>
                            <div>• Melody: Ab-C flowing on top (1st string)</div>
                            <div><strong>Measure 3:</strong></div>
                            <div>• Bass: F (1st fret, 6th string) on beat 1</div>
                            <div>• Melody: C-F flowing on top (1st/2nd strings)</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-green-900 dark:text-green-100">Ready to Hear It?</h4>
                        <p className="text-sm text-green-800 dark:text-green-200">Play this progression when you get home to hear the target sound</p>
                      </div>
                      <Button 
                        onClick={() => handlePlayProgression(['C', 'Dbmaj7', 'F'])}
                        className="bg-green-600 hover:bg-green-700"
                        data-testid="button-play-target"
                      >
                        ▶ Target Sound
                      </Button>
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
                    {content?.exercises?.map((exercise: any, index: number) => (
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
                    )) || (
                      <div className="col-span-3 text-center py-8">
                        <p className="text-muted-foreground">Practice exercises will appear here when lesson content is available.</p>
                      </div>
                    )}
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

              {/* Song Arranger Section */}
              <div className="mt-8">
                <SongArranger />
              </div>

              {/* Narrative Progressions Section */}
              <div className="mt-8">
                <NarrativeProgressions 
                  lessonId={lessonId || 'guitar-general'} 
                  instrumentId="guitar" 
                />
              </div>
            </div>
          </div>
        </main>
      </div>
      
      <PracticeTools 
        isVisible={practiceToolsVisible}
        onClose={() => setPracticeToolsVisible(false)}
      />
      
      {/* AI Assistant - passes lesson context */}
      <AiChat context={lesson ? `Guitar Lesson: ${lesson.title} - ${lesson.description}` : "Guitar Lesson"} />
    </div>
  );
}
