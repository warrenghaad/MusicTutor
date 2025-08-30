import NavigationHeader from "@/components/navigation-header";
import LessonSidebar from "@/components/lesson-sidebar";
import PracticeTools from "@/components/practice-tools";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Music, Users } from "lucide-react";

export default function BanjoLesson() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader activeInstrument="banjo" />
      
      <div className="flex">
        <LessonSidebar 
          instrument="banjo" 
          currentLessonId=""
          paths={[]}
        />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-6">
            <div className="text-center py-20">
              <Music className="w-16 h-16 text-primary mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-foreground mb-4">Banjo Lessons Coming Soon</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Banjo arrangement tools for converting pop songs and classical piece library will be available soon.
              </p>
              
              <Card className="max-w-md mx-auto">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="w-5 h-5" />
                    <span>What's Coming</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-left">
                    <h4 className="font-medium">Pop Song Arrangements</h4>
                    <p className="text-sm text-muted-foreground">Convert popular songs to banjo + ensemble arrangements</p>
                  </div>
                  <div className="text-left">
                    <h4 className="font-medium">Classical Banjo Pieces</h4>
                    <p className="text-sm text-muted-foreground">Library of classical banjo pieces with practice guides</p>
                  </div>
                  <div className="text-left">
                    <h4 className="font-medium">Fingerpicking Patterns</h4>
                    <p className="text-sm text-muted-foreground">Master traditional and modern fingerpicking techniques</p>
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
