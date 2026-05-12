import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Sparkles, Clock, CheckCircle, Music, Guitar, Piano, Drum, Mic2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface TodayChallenge {
  id: string;
  instrumentId: string;
  type: string;
  title: string;
  prompt: string;
  durationMinutes: number;
  difficulty: string;
  focusAreas: string[] | null;
  keyHint: string | null;
  tempoHint: number | null;
  date: string;
  completed: boolean;
}

const INSTRUMENTS: { id: string; label: string; icon: JSX.Element }[] = [
  { id: "guitar", label: "Guitar", icon: <Guitar className="w-4 h-4" /> },
  { id: "piano", label: "Piano", icon: <Piano className="w-4 h-4" /> },
  { id: "banjo", label: "Banjo", icon: <Drum className="w-4 h-4" /> },
  { id: "melody", label: "Melody", icon: <Mic2 className="w-4 h-4" /> },
];

function difficultyClass(d: string) {
  switch (d) {
    case "beginner": return "bg-green-100 text-green-800";
    case "intermediate": return "bg-yellow-100 text-yellow-800";
    case "advanced": return "bg-red-100 text-red-800";
    default: return "bg-gray-100 text-gray-800";
  }
}

export default function DailyChallengeCard() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [active, setActive] = useState("guitar");

  const { data: challenges = [], isLoading } = useQuery<TodayChallenge[]>({
    queryKey: ["/api/daily-challenges/today"],
  });

  const completeMutation = useMutation({
    mutationFn: (id: string) =>
      apiRequest(`/api/daily-challenges/${id}/complete`, { method: "POST" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/daily-challenges/today"] });
      toast({ title: "Challenge complete!", description: "Nice work — see you tomorrow." });
    },
  });

  const byInstrument = (id: string) => challenges.find(c => c.instrumentId === id);

  return (
    <Card className="border-2 border-amber-200 dark:border-amber-900/40 shadow-md mb-8" data-testid="card-daily-challenge">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span>Daily Musical Challenge</span>
          </span>
          <Badge variant="outline" className="text-xs">New each day</Badge>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          A fresh, instrument-specific exercise or improvisation prompt — every day.
        </p>
      </CardHeader>
      <CardContent>
        <Tabs value={active} onValueChange={setActive}>
          <TabsList className="grid w-full grid-cols-4">
            {INSTRUMENTS.map(i => (
              <TabsTrigger key={i.id} value={i.id} data-testid={`tab-challenge-${i.id}`}>
                <span className="flex items-center space-x-1">
                  {i.icon}
                  <span className="hidden sm:inline">{i.label}</span>
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          {INSTRUMENTS.map(i => {
            const c = byInstrument(i.id);
            return (
              <TabsContent key={i.id} value={i.id} className="mt-4">
                {isLoading ? (
                  <div className="animate-pulse space-y-3">
                    <div className="h-5 bg-muted rounded w-1/2" />
                    <div className="h-4 bg-muted rounded w-full" />
                    <div className="h-4 bg-muted rounded w-3/4" />
                  </div>
                ) : !c ? (
                  <p className="text-sm text-muted-foreground py-6 text-center">
                    No challenge available for {i.label} today.
                  </p>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold" data-testid={`text-challenge-title-${i.id}`}>
                          {c.title}
                        </h3>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <Badge variant="secondary" className="capitalize">
                            {c.type === "improv" ? "Improvisation" : "Exercise"}
                          </Badge>
                          <Badge className={difficultyClass(c.difficulty)}>{c.difficulty}</Badge>
                          <Badge variant="outline" className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{c.durationMinutes} min</span>
                          </Badge>
                          {c.keyHint && (
                            <Badge variant="outline" className="flex items-center space-x-1">
                              <Music className="w-3 h-3" />
                              <span>{c.keyHint}</span>
                            </Badge>
                          )}
                          {c.tempoHint && (
                            <Badge variant="outline">{c.tempoHint} BPM</Badge>
                          )}
                        </div>
                      </div>
                      {c.completed && (
                        <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> Done
                        </Badge>
                      )}
                    </div>

                    <p className="text-sm leading-relaxed text-foreground bg-muted/50 rounded-lg p-4 border">
                      {c.prompt}
                    </p>

                    {c.focusAreas && c.focusAreas.length > 0 && (
                      <div>
                        <p className="text-xs font-medium mb-1 text-muted-foreground">Focus</p>
                        <div className="flex flex-wrap gap-1">
                          {c.focusAreas.map((f, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">{f}</Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-2">
                      {c.completed ? (
                        <div className="flex items-center text-green-600 text-sm">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          You completed today's {i.label} challenge.
                        </div>
                      ) : (
                        <Button
                          onClick={() => completeMutation.mutate(c.id)}
                          disabled={completeMutation.isPending}
                          data-testid={`button-complete-challenge-${i.id}`}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Mark Challenge Complete
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </CardContent>
    </Card>
  );
}
