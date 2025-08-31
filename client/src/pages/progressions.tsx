import NavigationHeader from "@/components/navigation-header";
import EmotionalProgressions from "@/components/emotional-progressions";

export default function ProgressionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-progressions-title">
            Emotional Chord Progressions
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-progressions-subtitle">
            Discover chord progressions organized by their emotional character and therapeutic applications across all instruments
          </p>
        </div>

        <EmotionalProgressions />
      </main>
    </div>
  );
}