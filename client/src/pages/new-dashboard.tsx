import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import NavigationHeader from "@/components/navigation-header";
import AiChat from "@/components/ai-chat";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Calendar, 
  Clock, 
  Target, 
  CheckCircle, 
  Play, 
  ArrowRight, 
  Music, 
  BookOpen, 
  TrendingUp,
  Award,
  Timer,
  Guitar,
  Piano
} from "lucide-react";

interface DailyAssignment {
  id: string;
  userId: string;
  date: string;
  instrumentId: string;
  title: string;
  description?: string;
  lessonId?: string;
  exerciseType: string;
  estimatedDuration: number;
  difficulty: string;
  concepts: string[];
  completed: boolean;
  timeSpent: number;
  completedAt?: string;
  createdAt: string;
}

export default function Dashboard() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const today = new Date().toISOString().split('T')[0];

  // Get today's assignment
  const { data: todayAssignment, isLoading: loadingAssignment } = useQuery<DailyAssignment>({
    queryKey: ["/api/daily-assignments", today],
  });

  // Get this week's progress
  const { data: weeklyProgress = [], isLoading: loadingWeekly } = useQuery<DailyAssignment[]>({
    queryKey: ["/api/daily-assignments/week"],
  });

  // Complete assignment mutation
  const completeAssignmentMutation = useMutation({
    mutationFn: (assignmentId: string) => 
      apiRequest(`/api/daily-assignments/${assignmentId}/complete`, "POST"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/daily-assignments"] });
      toast({
        title: "Great work!",
        description: "Assignment completed successfully",
      });
    },
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "bg-green-100 text-green-800";
      case "intermediate": return "bg-yellow-100 text-yellow-800";
      case "advanced": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getInstrumentIcon = (instrumentId: string) => {
    switch (instrumentId) {
      case "guitar": return <Guitar className="w-5 h-5" />;
      case "piano": return <Piano className="w-5 h-5" />;
      case "melody": return <Music className="w-5 h-5" />;
      default: return <Music className="w-5 h-5" />;
    }
  };

  const calculateWeeklyProgress = () => {
    if (!Array.isArray(weeklyProgress) || weeklyProgress.length === 0) return 0;
    const completed = weeklyProgress.filter((a: DailyAssignment) => a.completed).length;
    const total = weeklyProgress.length;
    return total > 0 ? (completed / total) * 100 : 0;
  };

  const getTotalPracticeTime = () => {
    if (!Array.isArray(weeklyProgress) || weeklyProgress.length === 0) return 0;
    return weeklyProgress.reduce((total: number, assignment: DailyAssignment) => 
      total + (assignment.timeSpent || 0), 0);
  };

  if (loadingAssignment) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading today's assignment...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-4xl mx-auto p-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground" data-testid="text-dashboard-title">
                Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}!
              </h1>
              <p className="text-muted-foreground">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Week Progress</div>
              <div className="text-2xl font-bold text-primary">
                {Array.isArray(weeklyProgress) ? weeklyProgress.filter((a: DailyAssignment) => a.completed).length : 0}/{Array.isArray(weeklyProgress) ? weeklyProgress.length : 0}
              </div>
            </div>
          </div>

          {/* Weekly Progress Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Week Progress</p>
                    <p className="text-2xl font-bold">{Math.round(calculateWeeklyProgress())}%</p>
                  </div>
                </div>
                <Progress value={calculateWeeklyProgress()} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-2">
                  <Timer className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Practice Time</p>
                    <p className="text-2xl font-bold">{getTotalPracticeTime()}m</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Streak</p>
                    <p className="text-2xl font-bold">3 days</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Today's Practice - Prominent Section */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h2 className="text-4xl font-bold text-primary mb-2">TODAY'S PRACTICE</h2>
            <p className="text-lg text-muted-foreground">Your personalized musical focus for today</p>
          </div>
          
          {todayAssignment ? (
            <Card className="border-2 border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2 text-xl">
                    <Calendar className="w-6 h-6 text-primary" />
                    <span>Today's Assignment</span>
                  </CardTitle>
                  {todayAssignment?.completed ? (
                    <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Completed
                  </Badge>
                ) : (
                  <Badge variant="outline">
                    <Clock className="w-4 h-4 mr-1" />
                    {todayAssignment?.estimatedDuration || 0} min
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {getInstrumentIcon(todayAssignment?.instrumentId || 'guitar')}
                    <span className="font-medium capitalize">{todayAssignment?.instrumentId || 'guitar'}</span>
                  </div>
                  <Badge 
                    variant="secondary" 
                    className={getDifficultyColor(todayAssignment?.difficulty || 'beginner')}
                  >
                    {todayAssignment?.difficulty || 'beginner'}
                  </Badge>
                  <Badge variant="outline">{todayAssignment?.exerciseType || 'practice'}</Badge>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">{todayAssignment?.title || 'No assignment today'}</h3>
                  {todayAssignment?.description && (
                    <p className="text-muted-foreground mb-4">{todayAssignment.description}</p>
                  )}
                </div>

                {todayAssignment?.concepts && todayAssignment.concepts.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Focus Areas:</p>
                    <div className="flex flex-wrap gap-2">
                      {todayAssignment.concepts.map((concept: string, index: number) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {concept}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex space-x-4 pt-4">
                  {!todayAssignment?.completed ? (
                    <>
                      <Link href={todayAssignment?.lessonId ? `/lesson/${todayAssignment.lessonId}` : `/${todayAssignment?.instrumentId || 'guitar'}`}>
                        <Button size="lg" className="flex-1 text-lg py-3 bg-primary hover:bg-primary/90" data-testid="button-start-assignment">
                          <Play className="w-5 h-5 mr-2" />
                          START PRACTICE NOW
                        </Button>
                      </Link>
                      <Button 
                        variant="outline"
                        onClick={() => completeAssignmentMutation.mutate(todayAssignment?.id || '')}
                        disabled={completeAssignmentMutation.isPending}
                        data-testid="button-mark-complete"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Mark Complete
                      </Button>
                    </>
                  ) : (
                    <div className="flex items-center space-x-4 text-green-600">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-medium">Completed in {todayAssignment?.timeSpent || 0} minutes</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
          ) : (
            <Card className="border-2 border-dashed border-muted-foreground/20">
              <CardContent className="text-center py-12">
                <BookOpen className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No Assignment Today</h3>
              <p className="text-muted-foreground mb-6">
                Take a break or explore at your own pace
              </p>
              <div className="flex justify-center space-x-4">
                <Link href="/guitar">
                  <Button variant="outline" data-testid="button-explore-guitar">
                    <Guitar className="w-4 h-4 mr-2" />
                    Explore Guitar
                  </Button>
                </Link>
                <Link href="/piano">
                  <Button variant="outline" data-testid="button-explore-piano">
                    <Piano className="w-4 h-4 mr-2" />
                    Explore Piano
                  </Button>
                </Link>
                <Link href="/melody">
                  <Button variant="outline" data-testid="button-explore-melody">
                    <Music className="w-4 h-4 mr-2" />
                    Melodic Harmony
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Continue Learning</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Link href="/guitar">
                  <Button variant="ghost" className="w-full justify-start" data-testid="button-guitar-lessons">
                    <Guitar className="w-4 h-4 mr-3" />
                    Guitar Exploration
                    <ArrowRight className="w-4 h-4 ml-auto" />
                  </Button>
                </Link>
                <Link href="/piano">
                  <Button variant="ghost" className="w-full justify-start" data-testid="button-piano-lessons">
                    <Piano className="w-4 h-4 mr-3" />
                    Piano Harmony
                    <ArrowRight className="w-4 h-4 ml-auto" />
                  </Button>
                </Link>
                <Link href="/melody">
                  <Button variant="ghost" className="w-full justify-start" data-testid="button-melodic-harmony">
                    <Music className="w-4 h-4 mr-3" />
                    Melodic Harmony & Voice Leading
                    <ArrowRight className="w-4 h-4 ml-auto" />
                  </Button>
                </Link>
                <Link href="/collection">
                  <Button variant="ghost" className="w-full justify-start" data-testid="button-collection">
                    <Music className="w-4 h-4 mr-3" />
                    Music Collection
                    <ArrowRight className="w-4 h-4 ml-auto" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Practice Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Link href="/progressions">
                  <Button variant="ghost" className="w-full justify-start" data-testid="button-progressions">
                    <BookOpen className="w-4 h-4 mr-3" />
                    Chord Progressions
                    <ArrowRight className="w-4 h-4 ml-auto" />
                  </Button>
                </Link>
                <Link href="/practice">
                  <Button variant="ghost" className="w-full justify-start" data-testid="button-practice-tools">
                    <Target className="w-4 h-4 mr-3" />
                    Practice Mode
                    <ArrowRight className="w-4 h-4 ml-auto" />
                  </Button>
                </Link>
                <Link href="/nas">
                  <Button variant="ghost" className="w-full justify-start" data-testid="button-nas-setup">
                    <Award className="w-4 h-4 mr-3" />
                    NAS Configuration
                    <ArrowRight className="w-4 h-4 ml-auto" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* This Week's Schedule Preview */}
        {Array.isArray(weeklyProgress) && weeklyProgress.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">This Week's Journey</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {(weeklyProgress || []).slice(0, 7).map((assignment: DailyAssignment, index) => (
                  <div 
                    key={assignment.id} 
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      assignment.completed ? 'bg-green-50 border border-green-200' : 'bg-muted'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {assignment.completed ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-muted-foreground" />
                      )}
                      <div>
                        <p className="font-medium">{assignment.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(assignment.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                          • {assignment.instrumentId} • {assignment.estimatedDuration}m
                        </p>
                      </div>
                    </div>
                    <Badge 
                      variant={assignment.completed ? "default" : "secondary"}
                      className={assignment.completed ? "bg-green-100 text-green-800" : ""}
                    >
                      {assignment.difficulty}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
        </div>
      </main>
      
      {/* AI Assistant */}
      <AiChat context="Daily Practice Dashboard" />
    </div>
  );
}