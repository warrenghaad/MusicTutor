import NavigationHeader from "@/components/navigation-header";
import DailyKeyPractice from "@/components/daily-key-practice";

export default function PracticePage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-practice-title">
            Daily Key Practice
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-practice-subtitle">
            Systematic daily exploration through keys with classical motifs and concepts
          </p>
        </div>

        <DailyKeyPractice />
      </main>
    </div>
  );
}