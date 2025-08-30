import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import NavigationHeader from "@/components/navigation-header";
import { Link } from "wouter";
import { Music, Guitar, Piano, Clock, TrendingUp, BookOpen, Target } from "lucide-react";
import type { Instrument } from "@shared/schema";

export default function Dashboard() {
  const { data: instruments, isLoading } = useQuery<Instrument[]>({
    queryKey: ["/api/instruments"],
  });

  const mockProgress = {
    dailyGoal: 30,
    timeSpent: 22,
    lessonsCompleted: 4,
    totalLessons: 6,
    weeklyStreak: 5,
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading your music journey...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back to MusicMind</h1>
          <p className="text-lg text-muted-foreground">Continue your musical journey across multiple instruments</p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Practice</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockProgress.timeSpent} min</div>
              <Progress value={(mockProgress.timeSpent / mockProgress.dailyGoal) * 100} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-2">
                {mockProgress.dailyGoal - mockProgress.timeSpent} min remaining
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lessons Completed</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockProgress.lessonsCompleted}/{mockProgress.totalLessons}</div>
              <Progress value={(mockProgress.lessonsCompleted / mockProgress.totalLessons) * 100} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-2">
                {mockProgress.totalLessons - mockProgress.lessonsCompleted} lessons left today
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Weekly Streak</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockProgress.weeklyStreak} days</div>
              <p className="text-xs text-muted-foreground mt-2">Keep it up!</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Daily Goal</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round((mockProgress.timeSpent / mockProgress.dailyGoal) * 100)}%</div>
              <p className="text-xs text-muted-foreground mt-2">On track for today</p>
            </CardContent>
          </Card>
        </div>

        {/* Instruments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {instruments?.map((instrument) => (
            <Card key={instrument.id} className="lesson-card cursor-pointer hover:shadow-lg transition-all">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    {instrument.name === 'guitar' && <Guitar className="w-6 h-6 text-primary-foreground" />}
                    {instrument.name === 'piano' && <Piano className="w-6 h-6 text-primary-foreground" />}
                    {instrument.name === 'banjo' && <Music className="w-6 h-6 text-primary-foreground" />}
                  </div>
                  <div>
                    <CardTitle className="text-xl">{instrument.displayName}</CardTitle>
                    <p className="text-sm text-muted-foreground">Continue learning</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-muted rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Current Progress</span>
                      <span className="text-sm font-medium">3/8 lessons</span>
                    </div>
                    <Progress value={37.5} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Next Lesson:</p>
                    <p className="text-sm text-muted-foreground">
                      {instrument.name === 'guitar' && "Chord Construction & Intervals"}
                      {instrument.name === 'piano' && "Scale Patterns & Fingering"}
                      {instrument.name === 'banjo' && "Pop Song Arrangements"}
                    </p>
                  </div>
                  
                  <Link href={`/${instrument.name}`}>
                    <Button className="w-full" data-testid={`button-start-${instrument.name}`}>
                      Continue Learning
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Practice Tools</CardTitle>
            <p className="text-sm text-muted-foreground">Jump into practice with these essential tools</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex flex-col space-y-2" data-testid="button-metronome">
                <Clock className="w-6 h-6" />
                <span className="text-sm">Metronome</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col space-y-2" data-testid="button-chord-library">
                <Music className="w-6 h-6" />
                <span className="text-sm">Chord Library</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col space-y-2" data-testid="button-song-library">
                <BookOpen className="w-6 h-6" />
                <span className="text-sm">Song Library</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col space-y-2" data-testid="button-progress">
                <TrendingUp className="w-6 h-6" />
                <span className="text-sm">Progress</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
