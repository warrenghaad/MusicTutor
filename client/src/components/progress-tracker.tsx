import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Calendar, Clock, TrendingUp, Target } from "lucide-react";
import type { UserProgress } from "@shared/schema";

interface ProgressTrackerProps {
  userId: string;
}

export default function ProgressTracker({ userId }: ProgressTrackerProps) {
  const { data: progress = [] } = useQuery<UserProgress[]>({
    queryKey: ["/api/users", userId, "progress"],
  });

  const mockStats = {
    totalLessons: 24,
    completedLessons: 8,
    totalTime: 180, // minutes
    weeklyGoal: 210, // minutes
    currentStreak: 5,
    bestStreak: 12,
  };

  const weeklyProgress = (mockStats.totalTime / mockStats.weeklyGoal) * 100;
  const lessonProgress = (mockStats.completedLessons / mockStats.totalLessons) * 100;

  return (
    <div className="space-y-6">
      {/* Overall Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lessons Completed</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-lessons-completed">
              {mockStats.completedLessons}/{mockStats.totalLessons}
            </div>
            <Progress value={lessonProgress} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {Math.round(lessonProgress)}% complete
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Practice</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-weekly-time">
              {Math.floor(mockStats.totalTime / 60)}h {mockStats.totalTime % 60}m
            </div>
            <Progress value={weeklyProgress} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {mockStats.weeklyGoal - mockStats.totalTime} min remaining
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-current-streak">
              {mockStats.currentStreak} days
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Best: {mockStats.bestStreak} days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-weekly-sessions">
              5/7 days
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              2 days left this week
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {progress.slice(0, 5).map((item, index) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="text-sm font-medium">Lesson Progress</p>
                  <p className="text-xs text-muted-foreground">
                    {item.timeSpent} minutes • Score: {item.score || 0}%
                  </p>
                </div>
                <div className="text-xs text-muted-foreground">
                  {item.lastAccessed ? new Date(item.lastAccessed).toLocaleDateString() : 'No date'}
                </div>
              </div>
            ))}
            {progress.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                No progress data available yet. Start a lesson to begin tracking!
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
