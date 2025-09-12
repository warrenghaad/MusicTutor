import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Play, Clock, TrendingUp, Music, Mic } from "lucide-react";
import type { LessonPath, Lesson } from "@shared/schema";

interface LessonSidebarProps {
  instrument: string;
  currentLessonId: string;
  paths: LessonPath[];
  onOpenPracticeTools?: () => void;
}

export default function LessonSidebar({ instrument, currentLessonId, paths, onOpenPracticeTools }: LessonSidebarProps) {
  const currentPath = paths[0]; // Simplified - take first path

  const { data: lessons } = useQuery<Lesson[]>({
    queryKey: ["/api/paths", currentPath?.id, "lessons"],
    enabled: !!currentPath?.id,
  });

  const mockProgress = {
    dailyGoal: 6,
    completed: 4,
    timeSpent: 22,
  };

  return (
    <aside className="w-80 bg-card border-r border-border overflow-y-auto hidden lg:block">
      <div className="p-6">
        {/* Current Progress */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">Today's Progress</h2>
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Daily Goal</span>
              <span className="text-sm font-medium text-foreground" data-testid="text-daily-progress">
                {mockProgress.completed}/{mockProgress.dailyGoal} lessons
              </span>
            </div>
            <Progress value={(mockProgress.completed / mockProgress.dailyGoal) * 100} className="mb-2" />
            <p className="text-xs text-muted-foreground" data-testid="text-time-practiced">
              {mockProgress.timeSpent} minutes practiced today
            </p>
          </div>
        </div>

        {/* Current Lesson Path */}
        {currentPath && (
          <div className="mb-8">
            <h3 className="text-base font-semibold text-foreground mb-4">{currentPath.name}</h3>
            <div className="space-y-3">
              {lessons?.map((lesson, index) => (
                <div 
                  key={lesson.id}
                  className={`flex items-center space-x-3 p-3 rounded-lg ${
                    lesson.id === currentLessonId 
                      ? 'bg-primary/10 border-l-2 border-primary' 
                      : 'hover:bg-muted cursor-pointer'
                  }`}
                  data-testid={`lesson-item-${lesson.id}`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    lesson.id === currentLessonId 
                      ? 'bg-primary' 
                      : 'bg-muted'
                  }`}>
                    {lesson.id === currentLessonId ? (
                      <Play className="text-primary-foreground text-xs" />
                    ) : (
                      <span className="text-muted-foreground text-xs font-medium">{index + 1}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{lesson.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {lesson.duration} min • {lesson.id === currentLessonId ? 'In Progress' : 'Locked'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Practice Tools */}
        <div>
          <h3 className="text-base font-semibold text-foreground mb-4">Quick Tools</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              className="h-16 flex flex-col space-y-1"
              onClick={onOpenPracticeTools}
              data-testid="button-metronome"
            >
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-xs">Metronome</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-16 flex flex-col space-y-1"
              data-testid="button-progress"
            >
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-xs">Progress</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-16 flex flex-col space-y-1"
              data-testid="button-song-library"
            >
              <Music className="w-4 h-4 text-primary" />
              <span className="text-xs">Songs</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-16 flex flex-col space-y-1"
              data-testid="button-record"
            >
              <Mic className="w-4 h-4 text-primary" />
              <span className="text-xs">Record</span>
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
