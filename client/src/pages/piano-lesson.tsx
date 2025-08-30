import NavigationHeader from "@/components/navigation-header";
import LessonSidebar from "@/components/lesson-sidebar";
import PracticeTools from "@/components/practice-tools";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Piano, Music } from "lucide-react";

export default function PianoLesson() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader activeInstrument="piano" />
      
      <div className="flex">
        <LessonSidebar 
          instrument="piano" 
          currentLessonId=""
          paths={[]}
        />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-6">
            <div className="text-center py-20">
              <Piano className="w-16 h-16 text-primary mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-foreground mb-4">Piano Lessons Coming Soon</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Structured piano theory curriculum with progressive lessons will be available soon.
              </p>
              
              <Card className="max-w-md mx-auto">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Music className="w-5 h-5" />
                    <span>What's Coming</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-left">
                    <h4 className="font-medium">Scale Patterns & Fingering</h4>
                    <p className="text-sm text-muted-foreground">Learn proper fingering techniques for major and minor scales</p>
                  </div>
                  <div className="text-left">
                    <h4 className="font-medium">Chord Progressions</h4>
                    <p className="text-sm text-muted-foreground">Master common chord progressions and voice leading</p>
                  </div>
                  <div className="text-left">
                    <h4 className="font-medium">Classical Pieces</h4>
                    <p className="text-sm text-muted-foreground">Practice guides for beginner to intermediate repertoire</p>
                  </div>
                </CardContent>
              </Card>

              <Button className="mt-8" data-testid="button-back-dashboard">
                Back to Dashboard
              </Button>
            </div>
          </div>
        </main>
      </div>
      
      <PracticeTools />
    </div>
  );
}
