import NavigationHeader from "@/components/navigation-header";
import MusicCollectionManager from "@/components/music-collection-manager";

export default function CollectionPage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-collection-title">
            Music Collection & Listening
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-collection-subtitle">
            Upload your music collection and connect with Spotify to see what inspires your practice
          </p>
        </div>

        <MusicCollectionManager />
      </main>
    </div>
  );
}