import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Music, BookOpen, Clock, ArrowRight, Download } from "lucide-react";
import { Link } from "wouter";
import NavigationHeader from "@/components/navigation-header";
import AiChat from "@/components/ai-chat";

interface LessonPath {
  id: string;
  name: string;
  description: string;
  difficulty: string;
  order: number;
}

interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: number;
  content: {
    theory: string;
    concepts: string[];
    exercises?: Array<{
      name: string;
      description: string;
      progression?: string[];
      techniques?: string[];
      structure?: string;
      harmonicLanguage?: string[];
      application?: string;
    }>;
    flStudioTips?: string[];
    flStudioWorkflow?: string[];
  };
}

export default function MelodicHarmonyPage() {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const { data: paths = [], isLoading: pathsLoading } = useQuery({
    queryKey: ['/api/instruments/melody/paths'],
  });

  const { data: harmonicLessons = [], isLoading: harmonicLessonsLoading } = useQuery({
    queryKey: ['/api/paths/melodic-harmony/lessons'],
    enabled: paths.length > 0,
  });

  const { data: compositionLessons = [], isLoading: compositionLessonsLoading } = useQuery({
    queryKey: ['/api/paths/melodic-composition/lessons'],
    enabled: paths.length > 0,
  });

  const toggleSection = (sectionId: string) => {
    setOpenSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "bg-green-100 text-green-800";
      case "intermediate": return "bg-yellow-100 text-yellow-800";
      case "advanced": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const renderLesson = (lesson: Lesson) => (
    <Card key={lesson.id} className="mb-4">
      <Collapsible 
        open={openSections[lesson.id]} 
        onOpenChange={() => toggleSection(lesson.id)}
      >
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <BookOpen className="w-5 h-5 text-primary" />
                <div>
                  <CardTitle className="text-lg">{lesson.title}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{lesson.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{lesson.duration}m</span>
                </Badge>
                <ChevronDown 
                  className={`w-4 h-4 transition-transform ${
                    openSections[lesson.id] ? 'rotate-180' : ''
                  }`} 
                />
              </div>
            </div>
          </CardHeader>
        </CollapsibleTrigger>
        
        <CollapsibleContent>
          <CardContent className="pt-0">
            <div className="space-y-6">
              {/* Theory Section */}
              <div>
                <h4 className="font-semibold mb-2 text-primary">Theory Foundation</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lesson.content?.theory}
                </p>
              </div>

              {/* Key Concepts */}
              <div>
                <h4 className="font-semibold mb-3 text-primary">Key Concepts</h4>
                <div className="grid grid-cols-2 gap-2">
                  {lesson.content?.concepts?.map((concept, index) => (
                    <Badge key={index} variant="secondary" className="justify-start">
                      {concept}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Exercises */}
              {lesson.content.exercises && (
                <div>
                  <h4 className="font-semibold mb-3 text-primary">Practical Exercises</h4>
                  <div className="space-y-4">
                    {lesson.content.exercises.map((exercise, index) => (
                      <div key={index} className="border rounded-lg p-4 bg-muted/30">
                        <h5 className="font-medium mb-2">{exercise.name}</h5>
                        <p className="text-sm text-muted-foreground mb-3">
                          {exercise.description}
                        </p>
                        
                        {exercise.progression && (
                          <div className="mb-2">
                            <span className="text-xs font-medium text-muted-foreground">Chord Progression:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {exercise.progression.map((chord, i) => (
                                <Badge key={i} variant="outline" className="text-xs">
                                  {chord}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {exercise.techniques && (
                          <div>
                            <span className="text-xs font-medium text-muted-foreground">Techniques:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {exercise.techniques.map((technique, i) => (
                                <Badge key={i} variant="secondary" className="text-xs">
                                  {technique}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FL Studio Tips */}
              {lesson.content.flStudioTips && (
                <div>
                  <h4 className="font-semibold mb-3 text-primary flex items-center">
                    <Download className="w-4 h-4 mr-2" />
                    FL Studio Integration Tips
                  </h4>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <ul className="space-y-2">
                      {lesson.content.flStudioTips.map((tip, index) => (
                        <li key={index} className="text-sm flex items-start">
                          <ArrowRight className="w-3 h-3 mr-2 mt-1 text-blue-600 flex-shrink-0" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* FL Studio Workflow */}
              {lesson.content.flStudioWorkflow && (
                <div>
                  <h4 className="font-semibold mb-3 text-primary">FL Studio Workflow</h4>
                  <div className="bg-green-50 rounded-lg p-4">
                    <ul className="space-y-2">
                      {lesson.content.flStudioWorkflow.map((step, index) => (
                        <li key={index} className="text-sm flex items-start">
                          <span className="w-5 h-5 bg-green-600 text-white text-xs rounded-full flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                            {index + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="flex justify-center pt-4">
                <Link href={`/lesson/${lesson.id}`}>
                  <Button className="w-full max-w-md">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Start This Lesson
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );

  if (pathsLoading) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading melodic harmony lessons...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Music className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Melodic Harmony & Voice Leading</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Master complex voice leading, counterpoint, and multi-voice composition for FL Studio and digital production.
            Learn Bach-style principles applied to contemporary harmonic language.
          </p>
        </div>

        {/* Learning Paths */}
        <div className="space-y-8">
          {paths.map((path: LessonPath) => (
            <div key={path.id}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">{path.name}</h2>
                  <p className="text-muted-foreground">{path.description}</p>
                </div>
                <Badge className={getDifficultyColor(path.difficulty)}>
                  {path.difficulty}
                </Badge>
              </div>

              <div className="space-y-4">
                {path.id === 'melodic-harmony' && 
                  (harmonicLessonsLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto mb-2"></div>
                      <p className="text-sm text-muted-foreground">Loading lessons...</p>
                    </div>
                  ) : (
                    harmonicLessons.map(renderLesson)
                  ))
                }
                
                {path.id === 'melodic-composition' && 
                  (compositionLessonsLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto mb-2"></div>
                      <p className="text-sm text-muted-foreground">Loading lessons...</p>
                    </div>
                  ) : (
                    compositionLessons.map(renderLesson)
                  ))
                }
              </div>
            </div>
          ))}
        </div>
      </main>

      <AiChat context="Melodic Harmony & Voice Leading - FL Studio composition techniques" />
    </div>
  );
}