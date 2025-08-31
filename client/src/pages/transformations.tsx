import NavigationHeader from "@/components/navigation-header";
import TransformationExplorer from "@/components/transformation-explorer";

export default function TransformationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-transformations-title">
            Musical Transformations & Nuance
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-transformations-subtitle">
            Explore the subtle art of harmonic transformation and the nuanced spaces between chords where emotion lives
          </p>
        </div>

        <TransformationExplorer />
      </main>
    </div>
  );
}