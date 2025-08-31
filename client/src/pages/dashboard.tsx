import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import NavigationHeader from "@/components/navigation-header";
import { Link } from "wouter";
import { Music, Guitar, Piano, Heart, Lightbulb, Compass, BookOpen, Play } from "lucide-react";
import type { Instrument } from "@shared/schema";

export default function Dashboard() {
  const { data: instruments, isLoading } = useQuery<Instrument[]>({
    queryKey: ["/api/instruments"],
  });

  const getJourneyDescription = (instrumentName: string) => {
    switch (instrumentName) {
      case "guitar":
        return "Explore the fretboard as a canvas for expression and improvisation";
      case "piano":
        return "Discover harmonic relationships and voice leading for emotional depth";
      case "banjo":
        return "Transform melodies into arrangements that speak your musical language";
      default:
        return "Find your unique voice through musical exploration";
    }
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
      
      <main className="max-w-6xl mx-auto p-6">
        {/* Hero Section with Overarching Theme */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="text-dashboard-title">
            MusicMind
          </h1>
          <p className="text-xl text-muted-foreground mb-8" data-testid="text-dashboard-subtitle">
            Musical Expression Through Understanding
          </p>
          
          {/* Unified Musical Concepts */}
          <Card className="max-w-4xl mx-auto mb-8">
            <CardHeader>
              <CardTitle className="flex items-center justify-center space-x-2">
                <Compass className="w-6 h-6 text-primary" />
                <span>Your Musical Journey</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Heart className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Expression & Therapy</h3>
                  <p className="text-sm text-muted-foreground">
                    Use music to articulate feelings and find pathways through emotional landscapes
                  </p>
                </div>
                <div className="text-center">
                  <Lightbulb className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Understanding Connections</h3>
                  <p className="text-sm text-muted-foreground">
                    Discover how harmony, melody, and rhythm interconnect across all instruments
                  </p>
                </div>
                <div className="text-center">
                  <Compass className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Personal Path</h3>
                  <p className="text-sm text-muted-foreground">
                    Follow your unique musical arc, guided by curiosity rather than metrics
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Instruments as Musical Paths */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {instruments?.map((instrument) => (
            <Card key={instrument.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="flex justify-center text-primary mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    {instrument.name === 'guitar' && <Guitar className="w-8 h-8" />}
                    {instrument.name === 'piano' && <Piano className="w-8 h-8" />}
                    {instrument.name === 'banjo' && <Music className="w-8 h-8" />}
                  </div>
                </div>
                <CardTitle className="capitalize" data-testid={`text-${instrument.id}-title`}>
                  {instrument.displayName}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground text-center">
                  {getJourneyDescription(instrument.name)}
                </p>
                
                <div className="text-center space-y-2">
                  <Link href={`/${instrument.name}`}>
                    <Button className="w-full" data-testid={`button-explore-${instrument.id}`}>
                      <Compass className="w-4 h-4 mr-2" />
                      Begin Exploration
                    </Button>
                  </Link>
                  <Link href={`/${instrument.name}/lessons`}>
                    <Button variant="outline" className="w-full" data-testid={`button-concepts-${instrument.id}`}>
                      <BookOpen className="w-4 h-4 mr-2" />
                      Musical Concepts
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Musical Connections */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Connecting Musical Ideas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center">
                  <Heart className="w-5 h-5 text-primary mr-2" />
                  Today's Musical Mood
                </h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start" data-testid="button-contemplative">
                    Contemplative - Minor keys & slower tempos
                  </Button>
                  <Button variant="outline" className="w-full justify-start" data-testid="button-energetic">
                    Energetic - Rhythmic patterns & modal scales
                  </Button>
                  <Button variant="outline" className="w-full justify-start" data-testid="button-exploratory">
                    Exploratory - Improvisation & harmonic discovery
                  </Button>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center">
                  <Lightbulb className="w-5 h-5 text-primary mr-2" />
                  Universal Music Concepts
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="p-3 bg-muted rounded-lg">
                    <strong>Voice Leading:</strong> How melodies move between chords across piano, guitar, and banjo
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <strong>Modal Colors:</strong> Emotional qualities that transcend instruments
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <strong>Rhythmic Feel:</strong> Pulse and groove as universal musical language
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}