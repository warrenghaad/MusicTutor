import NavigationHeader from "@/components/navigation-header";
import RecordingConfidence from "@/components/recording-confidence";

export default function RecordingPage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-recording-title">
            Recording Confidence & Arrangements
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-recording-subtitle">
            Build confidence with recording through gradual exposure and mindful practice with meaningful songs
          </p>
        </div>

        <RecordingConfidence />
      </main>
    </div>
  );
}